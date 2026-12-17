// Función de Vercel para /api/tts (en Vercel no se ejecuta server.ts).
type Role = 'narrator' | 'kuko';

const MAX_TEXT_LENGTH = 1200;

function formatText(raw: string): string {
  return raw
    .replace(/[<>]/g, '')
    .replace(/\s*\[pausa-larga\]\s*/gi, ' ... ')
    .replace(/([.!?…])\s*\[pausa(-corta)?\]\s*/gi, '$1 ')
    .replace(/\s*\[pausa(-corta)?\]\s*/gi, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

const normalize = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

async function findVoice(apiKey: string, role: Role): Promise<string | null> {
  const fixed = (
    role === 'kuko' ? process.env.ELEVENLABS_VOICE_KUKO_ID : process.env.ELEVENLABS_VOICE_NATALIA_ID
  )?.trim();
  if (fixed) return fixed;

  const res = await fetch('https://api.elevenlabs.io/v1/voices', {
    headers: { 'xi-api-key': apiKey },
  });
  if (!res.ok) return null;
  const { voices = [] } = (await res.json()) as { voices?: { voice_id: string; name: string }[] };
  const target = role === 'kuko' ? 'kukukobi' : 'natalia';
  return voices.find((v) => normalize(v.name).includes(target))?.voice_id ?? null;
}

export default async function handler(req: any, res: any) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'METHOD_NOT_ALLOWED' });

  const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
  if (!apiKey) return res.status(503).json({ error: 'ELEVENLABS_NOT_CONFIGURED' });

  const role: Role = req.body?.voice === 'kuko' ? 'kuko' : 'narrator';
  const text = formatText(String(req.body?.text ?? '').slice(0, MAX_TEXT_LENGTH));
  if (!text) return res.status(400).json({ error: 'EMPTY_TEXT' });

  try {
    const voiceId = await findVoice(apiKey, role);
    if (!voiceId) return res.status(503).json({ error: 'VOICE_NOT_FOUND' });

    const upstream = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}?output_format=mp3_44100_128`,
      {
        method: 'POST',
        headers: { 'xi-api-key': apiKey, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text,
          model_id: process.env.ELEVENLABS_MODEL_ID?.trim() || 'eleven_v4',
          voice_settings: { stability: 0.5, similarity_boost: 0.75 },
        }),
      }
    );
    if (!upstream.ok) {
      console.error('ElevenLabs', upstream.status, (await upstream.text()).slice(0, 300));
      return res.status(502).json({ error: 'UPSTREAM_TTS_ERROR' });
    }
    res.setHeader('Content-Type', 'audio/mpeg');
    return res.status(200).send(Buffer.from(await upstream.arrayBuffer()));
  } catch (error) {
    console.error(error);
    return res.status(502).json({ error: 'TTS_NETWORK_ERROR' });
  }
}
