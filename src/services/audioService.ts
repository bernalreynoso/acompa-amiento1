/**
 * Audio de El Cuaderno de Actividades de Kuko.
 *
 * Kukukobi dice únicamente el saludo de Kuko; Natalia Lizeth explica todo lo demás.
 * Se usan las voces de ElevenLabs (/api/tts) o los MP3 locales. No hay voz de respaldo
 * del navegador: si ElevenLabs falla, se muestra el motivo en pantalla.
 */


export type VoiceRole = 'narrator' | 'kuko';

type AudioState = { isSpeaking: boolean; activeKey: string | null; warning: string | null };
type AudioListener = (state: AudioState) => void;

/** Separa el saludo (voz de Kuko) de la explicación (voz de Natalia). */
export function splitKukoScript(text: string): { greeting: string; rest: string } {
  const pause = /\s*\[pausa(?:-corta|-larga)?\]\s*/;
  const soyKuko = text.match(/^[\s\S]*?Soy Kuko[.!]/i);
  let end = soyKuko ? soyKuko[0].length : 0;
  if (!end && /^¡(Hola|Yuju|Bravo|Llegó|Muchísimas)/.test(text)) {
    const first = text.match(pause);
    end = first?.index ?? text.length;
  }
  return {
    greeting: text.slice(0, end).trim(),
    rest: text.slice(end).replace(new RegExp('^' + pause.source), '').trim(),
  };
}

export const KUKO_VOICE_GREETING_URL = '/media/audio/voces/kuko-saludo-completo.mp3';
export const KUKO_VOICE_HOLA_URL = '/media/audio/voces/kuko-hola.mp3';
export const LEONCITO_GAME_AUDIO_URL = '/media/audio/voces/leoncito-escuchar-y-hacer.mp3';

class KukoAudioService {
  // Un solo reproductor: así el navegador permite encadenar saludo y explicación
  private player: HTMLAudioElement | null = null;
  private warning: string | null = null;
  private isSpeaking = false;
  private activeKey: string | null = null;
  private listeners = new Set<AudioListener>();
  private missingMp3Cache = new Set<string>();
  private ttsBlobCache = new Map<string, string>();
  private serverTtsUnavailableUntil = 0;
  private playbackToken = 0;

  subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener({ isSpeaking: this.isSpeaking, activeKey: this.activeKey, warning: this.warning });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const snapshot = { isSpeaking: this.isSpeaking, activeKey: this.activeKey, warning: this.warning };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  stop() {
    this.playbackToken += 1;
    this.player?.pause();
    this.isSpeaking = false;
    this.activeKey = null;
    this.emit();
  }

  private finish() {
    this.isSpeaking = false;
    this.activeKey = null;
    this.emit();
  }

  private fail(reason: string) {
    this.warning = reason;
    this.finish();
  }

  dismissWarning() {
    this.warning = null;
    this.emit();
  }

  private async playAudioSrc(
    src: string,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<boolean> {
    if (token !== this.playbackToken) return true;
    try {
      const audio = (this.player ??= new Audio());
      const done = () => {
        if (token !== this.playbackToken) return;
        if (onEndedNext) onEndedNext();
        else this.finish();
      };
      audio.onended = done;
      audio.onerror = done;
      audio.src = src;
      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();
      await audio.play();
      return true;
    } catch {
      return false;
    }
  }

  private async tryPlayMp3(
    url: string,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<boolean> {
    if (this.missingMp3Cache.has(url)) return false;

    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (token !== this.playbackToken) return true;
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('audio')) {
        this.missingMp3Cache.add(url);
        return false;
      }

      const played = await this.playAudioSrc(url, key, token, onEndedNext);
      if (!played) {
        this.missingMp3Cache.add(url);
      }
      return played;
    } catch {
      this.missingMp3Cache.add(url);
      return false;
    }
  }

  private async playElevenLabs(
    text: string,
    voice: VoiceRole,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<void> {
    const cacheKey = `${voice}::${text}`;
    let url = this.ttsBlobCache.get(cacheKey);

    if (!url) {
      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();
      try {
        const res = await fetch('/api/tts', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text, voice }),
        });
        const contentType = res.headers.get('content-type') || '';
        if (token !== this.playbackToken) return;
        if (!res.ok || !contentType.includes('audio')) {
          const body = contentType.includes('json') ? await res.json() : null;
          const reasons: Record<string, string> = {
            ELEVENLABS_NOT_CONFIGURED: 'Falta la clave ELEVENLABS_API_KEY en Secrets.',
            VOICE_NOT_FOUND: 'No encontré la voz en tu cuenta de ElevenLabs.',
            UPSTREAM_TTS_ERROR: 'ElevenLabs rechazó la petición (revisa la clave y los créditos).',
            TOO_MANY_REQUESTS: 'Demasiadas peticiones; espera un minuto.',
          };
          this.fail(reasons[body?.error] ?? `El servidor de voces no responde (código ${res.status}).`);
          return;
        }
        const blob = await res.blob();
        if (token !== this.playbackToken) return;
        url = URL.createObjectURL(blob);
        this.ttsBlobCache.set(cacheKey, url);
      } catch {
        if (token === this.playbackToken) this.fail('No hay conexión con el servidor de voces.');
        return;
      }
    }

    const played = await this.playAudioSrc(url, key, token, onEndedNext);
    if (!played && token === this.playbackToken) {
      this.fail('El navegador bloqueó el audio; toca el botón otra vez.');
    }
  }

  async play({
    text,
    audioUrl,
    voice = 'narrator',
    key,
  }: {
    text: string;
    fallbackText?: string;
    audioUrl?: string;
    introAudioUrl?: string;
    voice?: VoiceRole;
    key: string;
  }): Promise<void> {
    if (this.isSpeaking && this.activeKey === key) {
      this.stop();
      return;
    }

    this.warning = null;
    this.stop();
    const token = this.playbackToken;

    // MP3 grabado, si existe
    if (audioUrl && (await this.tryPlayMp3(audioUrl, key, token))) return;
    if (token !== this.playbackToken) return;

    const { greeting, rest } =
      voice === 'kuko' ? splitKukoScript(text.trim()) : { greeting: '', rest: text.trim() };
    const explain = () => void this.playElevenLabs(rest, 'narrator', key, token);

    if (greeting) {
      await this.playElevenLabs(greeting, 'kuko', key, token, rest ? explain : undefined);
    } else if (rest) {
      explain();
    }
  }
}

export const audioService = new KukoAudioService();
