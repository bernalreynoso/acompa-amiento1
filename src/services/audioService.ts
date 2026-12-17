/**
 * Servicio de audio infantil para El Cuaderno de Actividades de Kuko.
 *
 * Prioridad de reproducción (sin encimar voces y con respaldo automático):
 * 1. Si existe un archivo MP3 local en `public/media/audio/...`, lo reproduce al instante.
 * 2. Si el servidor tiene configurada la API de ElevenLabs (`/api/tts`), genera y guarda en caché
 *    el audio con la voz de Natalia Lizeth (`narrator`) o Kukukobi (`kuko`).
 * 3. Si aún no se configura la clave en Secrets, reproduce la voz local de Kuko (cuando aplica)
 *    y continúa con síntesis de voz en español de México (`es-MX`) del navegador.
 */

import { stripPauseMarkers } from './narrationScript';

export type VoiceRole = 'narrator' | 'kuko';

type AudioListener = (state: { isSpeaking: boolean; activeKey: string | null }) => void;

export const KUKO_VOICE_GREETING_URL = '/media/audio/voces/kuko-saludo-completo.mp3';
export const KUKO_VOICE_HOLA_URL = '/media/audio/voces/kuko-hola.mp3';
export const LEONCITO_GAME_AUDIO_URL = '/media/audio/voces/leoncito-escuchar-y-hacer.mp3';

class KukoAudioService {
  private currentAudio: HTMLAudioElement | null = null;
  private isSpeaking = false;
  private activeKey: string | null = null;
  private listeners = new Set<AudioListener>();
  private missingMp3Cache = new Set<string>();
  private ttsBlobCache = new Map<string, string>();
  private serverTtsUnavailableUntil = 0;
  private playbackToken = 0;

  subscribe(listener: AudioListener): () => void {
    this.listeners.add(listener);
    listener({ isSpeaking: this.isSpeaking, activeKey: this.activeKey });
    return () => {
      this.listeners.delete(listener);
    };
  }

  private emit() {
    const snapshot = { isSpeaking: this.isSpeaking, activeKey: this.activeKey };
    this.listeners.forEach((fn) => fn(snapshot));
  }

  isSpeechSupported(): boolean {
    return typeof window !== 'undefined' && 'speechSynthesis' in window;
  }

  stop() {
    this.playbackToken += 1;
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    if (this.isSpeechSupported()) {
      window.speechSynthesis.cancel();
    }
    this.isSpeaking = false;
    this.activeKey = null;
    this.emit();
  }

  private pickMexicanVoice(): SpeechSynthesisVoice | null {
    if (!this.isSpeechSupported()) return null;
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;

    const preferredFemaleNames = [
      'paulina',
      'dalia',
      'sabina',
      'monica',
      'mónica',
      'lucia',
      'lucía',
      'paloma',
      'sofia',
      'sofía',
      'elena',
      'natalia',
    ];

    const esMxVoices = voices.filter(
      (v) => v.lang.toLowerCase() === 'es-mx' || v.lang.toLowerCase().startsWith('es-mx')
    );
    const warmEsMx = esMxVoices.find((v) =>
      preferredFemaleNames.some((name) => v.name.toLowerCase().includes(name))
    );
    if (warmEsMx) return warmEsMx;
    if (esMxVoices.length > 0) return esMxVoices[0];

    const esLatamVoices = voices.filter((v) =>
      ['es-419', 'es-us', 'es-co', 'es-ar', 'es-cl', 'es-pe'].some((code) =>
        v.lang.toLowerCase().startsWith(code)
      )
    );
    const warmLatam = esLatamVoices.find((v) =>
      preferredFemaleNames.some((name) => v.name.toLowerCase().includes(name))
    );
    if (warmLatam) return warmLatam;
    if (esLatamVoices.length > 0) return esLatamVoices[0];

    return voices.find((v) => v.lang.toLowerCase().startsWith('es')) ?? null;
  }

  private speakWithBrowserTTS(text: string, key: string, token: number) {
    if (token !== this.playbackToken) return;
    const cleanSpoken = stripPauseMarkers(text);
    if (!this.isSpeechSupported() || !cleanSpoken) {
      this.isSpeaking = false;
      this.activeKey = null;
      this.emit();
      return;
    }

    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(cleanSpoken);
      utterance.lang = 'es-MX';
      utterance.rate = 0.86;
      utterance.pitch = 1.08;

      const voice = this.pickMexicanVoice();
      if (voice) {
        utterance.voice = voice;
      }

      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();

      utterance.onend = () => {
        if (this.activeKey === key && token === this.playbackToken) {
          this.isSpeaking = false;
          this.activeKey = null;
          this.emit();
        }
      };

      utterance.onerror = () => {
        if (this.activeKey === key && token === this.playbackToken) {
          this.isSpeaking = false;
          this.activeKey = null;
          this.emit();
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      this.isSpeaking = false;
      this.activeKey = null;
      this.emit();
    }
  }

  private async playAudioSrc(
    src: string,
    key: string,
    token: number,
    onEndedNext?: () => void
  ): Promise<boolean> {
    if (token !== this.playbackToken) return true;
    try {
      const audio = new Audio(src);
      this.currentAudio = audio;
      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();

      audio.onended = () => {
        if (token !== this.playbackToken) return;
        this.currentAudio = null;
        if (onEndedNext) {
          onEndedNext();
        } else if (this.activeKey === key) {
          this.isSpeaking = false;
          this.activeKey = null;
          this.emit();
        }
      };

      audio.onerror = () => {
        this.currentAudio = null;
        if (token === this.playbackToken) {
          if (onEndedNext) {
            onEndedNext();
          } else {
            this.isSpeaking = false;
            this.activeKey = null;
            this.emit();
          }
        }
      };

      await audio.play();
      return true;
    } catch {
      this.currentAudio = null;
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

  private async tryPlayElevenLabs(
    text: string,
    voice: VoiceRole,
    key: string,
    token: number
  ): Promise<boolean> {
    const cleanText = text.trim();
    if (!cleanText) return false;

    const cacheKey = `${voice}::${cleanText}`;
    const cachedUrl = this.ttsBlobCache.get(cacheKey);
    if (cachedUrl) {
      return this.playAudioSrc(cachedUrl, key, token);
    }

    if (Date.now() < this.serverTtsUnavailableUntil) {
      return false;
    }

    try {
      // Marcar botón activo mientras llega el audio para permitir cancelar con un toque
      this.isSpeaking = true;
      this.activeKey = key;
      this.emit();

      const res = await fetch('/api/tts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: cleanText, voice }),
      });

      if (token !== this.playbackToken) return true;

      if (res.status === 503 || res.status === 404) {
        // Servidor sin clave configurada aún; reintentar tras 60s por si se agregó el secreto
        this.serverTtsUnavailableUntil = Date.now() + 60_000;
        this.isSpeaking = false;
        this.activeKey = null;
        this.emit();
        return false;
      }

      if (!res.ok) {
        this.isSpeaking = false;
        this.activeKey = null;
        this.emit();
        return false;
      }

      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('audio')) {
        this.isSpeaking = false;
        this.activeKey = null;
        this.emit();
        return false;
      }

      const blob = await res.blob();
      if (token !== this.playbackToken) return true;

      const blobUrl = URL.createObjectURL(blob);
      if (this.ttsBlobCache.size >= 80) {
        const oldestKey = this.ttsBlobCache.keys().next().value;
        if (oldestKey) {
          const oldUrl = this.ttsBlobCache.get(oldestKey);
          if (oldUrl) URL.revokeObjectURL(oldUrl);
          this.ttsBlobCache.delete(oldestKey);
        }
      }
      this.ttsBlobCache.set(cacheKey, blobUrl);

      return this.playAudioSrc(blobUrl, key, token);
    } catch {
      if (token === this.playbackToken) {
        this.isSpeaking = false;
        this.activeKey = null;
        this.emit();
      }
      return false;
    }
  }

  async play({
    text,
    fallbackText,
    audioUrl,
    introAudioUrl,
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

    this.stop();
    const token = this.playbackToken;

    // 1. Archivo MP3 estático local si existe
    if (audioUrl) {
      const played = await this.tryPlayMp3(audioUrl, key, token);
      if (played) return;
    }

    if (token !== this.playbackToken) return;

    // 2. Proxy seguro de ElevenLabs (Natalia Lizeth / Kukukobi)
    const playedElevenLabs = await this.tryPlayElevenLabs(text, voice, key, token);
    if (playedElevenLabs) return;

    if (token !== this.playbackToken) return;

    // 3. Respaldo: clip local de Kuko + síntesis es-MX del navegador
    const textForBrowser = fallbackText ?? text;
    if (introAudioUrl) {
      const playedIntro = await this.tryPlayMp3(introAudioUrl, key, token, () => {
        this.speakWithBrowserTTS(textForBrowser, key, token);
      });
      if (playedIntro) return;
    }

    this.speakWithBrowserTTS(textForBrowser, key, token);
  }
}

export const audioService = new KukoAudioService();

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}
