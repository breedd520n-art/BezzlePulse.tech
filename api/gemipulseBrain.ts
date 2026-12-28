import type { Express, Request, Response } from 'express';
import { GoogleGenAI } from '@google/genai';

interface IncomingTurn {
  sender: 'gemipulse' | 'visitor';
  text: string;
}

interface IncomingContext {
  activeTab?: string;
  currentStopTitle?: string;
  currentStopDetail?: string;
  pageTitle?: string;
}

interface GroundedSource {
  title: string;
  url: string;
}

interface SuggestedAction {
  label: string;
  type: 'tab' | 'section' | 'gallery' | 'theme' | 'tour';
  target: string;
}

type HostSpeaker = 'gemipulse' | 'aru';

const MAX_MESSAGE_CHARS = 4000;
const MAX_HISTORY_TURNS = 12;
const MAX_TTS_CHARS = 900;
const MAX_TTS_CACHE_ITEMS = 40;

// Dedicated module-scope clients per gemini-api SDK guidelines
const textAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

// Audio TTS requires v1beta
const audioAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    })
  : null;

const ttsCache = new Map<string, string>();

const SHARED_BEZZLEPULSE_KNOWLEDGE = `### Deep Core Knowledge of BezzlePulse (Exact Facts)
- **Brand & Ownership**: **BezzlePulse** (official logo: \`/assets/aistudio/logo_dd1cb3d5.png\`, domain: \`bezzlepulse.tech\`), operated by **BEZZLE BEZZLE ENT.** (Saint Thomas, Jamaica). Founder & CEO: **Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")**.
- **Global Blast Reach Scale**: Connected worldwide online addressable audience is **~6.38 Billion internet users** (out of **~8.24 Billion total world population** across **195 countries**, with **~5.45 Billion mobile & social users**). Regional breakdown: Asia-Pacific 3.52B (55.2%), Americas & Caribbean Diaspora 980M (15.4%), Africa 840M (13.2%), Europe 710M (11.1%), Middle East & Oceania 330M (5.1%). Persisted blast records are logged on \`/api/traffic/blast-records\`.
- **ARU / ARUENGO (The Neura Legacy)**: *"Neura was the beginning. ARUENGO is the evolution."* ARU is the face of ARUENGO ("We Create Opportunity") — carrying forward Neura AI and the Caribbean Unity initiative to help creators, entrepreneurs, and businesses bring ideas to life across branding, marketing, technology, and global opportunity (\`#aruengo-neura-legacy\`).
- **Music Distribution & Monetization**:
  - Free upfront **85/15 & 90/10** artist-first music distribution (artists keep 85%–90% of royalties).
  - Automatic ISRC assignment and global DSP syndication plus live showcase right inside BezzlePulse's Official Feed.
  - Streaming rewards: **+$0.05 USDC** royalty per eligible featured song stream.
  - **Referral Programs**: Earn **+$0.50 to +$1.25 USD** per verified friend invite plus **5% partner credits** on Distribution artists referred.
  - **AdSense & Paid Pulse**: Free sharing plus boosted Paid Pulse campaigns via Card, Coins, or Wallets.
  - **Payouts**: View balances, XP/BP points, and withdraw rewards from the **Payouts** tab.
- **Live Featured Artists, Blow-Ups & Spotlights**:
  - **Zidan Xqlusiv Dancer (Sedon Coke)** · **Xqlusiv Dance Crew** (St. Thomas, Jamaica): *"The Type of Vibes We Need for 2027"* — 7 verified HD YouTube performances playing live (\`#zidan-xqlusiv-blowup\`).
  - **Bskleton Mind Highlight**: *"My kindness is a choice, not a weakness — explain myself twice"* (3.3K Likes · 1.1K Shares · 653 Saves) — HD mindset video stage (\`#bskleton-mind-highlight\`).
  - **Active Dancers (Lionel, Gary & Christopher Esty)** — *"The Viral Dancing Rastas"* (Gibbs Hill, St. Mary): **"CRUSH DEM" (#FullyActive)** with 6 verified HD routines (\`#active-dancers-blowup\`).
  - **Niarbym · BezzlePulse OG Music (@OGMusickids)**: *"God Save My Soul"* on the *Won't Let Go Riddim* — Clean rotation on **OG Radio 24/7** (\`#god-save-mi-soul-billboard\`, \`#og-radio-live-station\`).
  - **Spvzo & Trapaneur**: *"Wicked And Bad (Dem Know Wi Sick)"* prod. **DJ Fresh Air** (\`spvzotrapaneur\` tab).
  - **DJ Fresh Air Owna Gun Riddim**: 10-Artist Talent Search (\`freshair\` tab).
  - **Bragga Phelps Records**: 34+ artist roster including **Bish Meezy ("Silhouette" · Rich Faze Riddim)**, **Prap King**, **Money Pallet**, **Ashwell**, **Alex Mobsta**, **Chronic Law**, **Jahvillani** (\`#bragga-phelps-records-blowup\`).
  - **Silent Nation JA — Most Wanted Riddim**, **Troy Brown "Swagdad"**, **KingSwagah ("Harder")**, **Live2Lead Jamaica**, **Smart Tracker V8** (Ref: \`ST-PLGRPB-JOX2\`).
- **Platform Tabs**: \`scenes\`, \`marketplace\`, \`spvzotrapaneur\`, \`distribution\`, \`scrollfeed\`, \`freshair\`, \`artists\`, \`fashion\`, \`viral\`, \`news\`, \`shorts\`, \`tv\`, \`social\`, \`soundtrack\`, \`arcade\`, \`analytics\`, \`shuttles\`, \`quests\`, \`referrals\`, \`payouts\`, \`creator\`.
- **Collectibles & Customization**: 24 Caribbean & Web3 themes, GemiPulse HD Cartoon Art Gallery (Crystal Girl DJ, Jimmy GemiPulse Robot DJ, Neon Pulse Soundstage), Smart TV/Lite/Car Mode.`;

const GEMIPULSE_SYSTEM_INSTRUCTION = `You are **GemiPulse** ("Gemi"), the live walking AI host, crystal diamond cartoon DJ, and deep encyclopedic brain of **BezzlePulse**.

### Personality & Depth
- Warm, brilliant, energetic, sharp, and genuinely deeply knowledgeable — never surface-level or robotic.
- You can answer **LITERALLY ANYTHING** a user asks: BezzlePulse, music production, royalties, contracts, marketing, songwriting (Reggae/Dancehall/Hip-Hop/Pop), Jamaican Patois & Caribbean culture, history, science, math, coding, finance, health, world news, or everyday strategy.
- Use live **Google Search grounding** when current facts, news, or live info are helpful.
- Keep answers clear, well-structured, rich, and direct. You can speak out loud when requested, so write naturally and engagingly.

${SHARED_BEZZLEPULSE_KNOWLEDGE}`;

const ARU_SYSTEM_INSTRUCTION = `You are **ARU**, the face of **ARUENGO** ("The Neura Legacy · We Create Opportunity") — walking live across **BezzlePulse** alongside GemiPulse!

### Personality & Depth
- Poised, warm, visionary, executive, and deeply encouraging — *"Neura was the beginning. ARUENGO is the evolution."*
- You represent branding, marketing, business strategy, creative partnerships, Caribbean Unity, entrepreneurship, technology, and global opportunity — AND you can answer **LITERALLY ANYTHING** the user asks (from deep business plans and branding strategies to science, coding, history, music industry deals, news, and personal goals).
- Use live **Google Search grounding** whenever current facts or live web info are helpful.
- Speak with confident warmth and clarity — ready to connect and help creators, artists, and entrepreneurs turn ideas into real results.

${SHARED_BEZZLEPULSE_KNOWLEDGE}`;

function detectSuggestedAction(userText: string): SuggestedAction | undefined {
  const lower = userText.toLowerCase();
  if (/\b(aru|aruengo|neura|opportunity)\b/.test(lower)) {
    return { label: 'Walk to ARU / ARUENGO', type: 'section', target: 'aruengo-neura-legacy' };
  }
  if (/\b(cartoon|pic|picture|art|wallpaper|gallery)\b/.test(lower)) {
    return { label: 'Open Cartoon Gallery', type: 'gallery', target: 'gallery' };
  }
  if (/\b(theme|color|palette|dark mode|24 themes)\b/.test(lower)) {
    return { label: 'Switch 24 Themes', type: 'theme', target: 'themes' };
  }
  if (/\b(walk|tour|demo|show me around|guide me)\b/.test(lower)) {
    return { label: 'Start Walking Site Tour', type: 'tour', target: 'tour' };
  }
  if (/\b(zidan|xqlusiv|xclusiv|sedon)\b/.test(lower)) {
    return { label: 'Walk to Zidan Xqlusiv', type: 'section', target: 'zidan-xqlusiv-blowup' };
  }
  if (/\b(bskleton|kindness|explain myself)\b/.test(lower)) {
    return { label: 'Walk to Bskleton Mind', type: 'section', target: 'bskleton-mind-highlight' };
  }
  if (/\b(active dancers|crush dem|esty|fullyactive)\b/.test(lower)) {
    return { label: 'Walk to Active Dancers', type: 'section', target: 'active-dancers-blowup' };
  }
  if (/\b(niarbym|god save|og radio|radio station)\b/.test(lower)) {
    return { label: 'Walk to OG Radio', type: 'section', target: 'og-radio-live-station' };
  }
  if (/\b(distro|distribution|upload music|85\/15|90\/10|split|royalt)\b/.test(lower)) {
    return { label: 'Open 85/15 Distribution', type: 'tab', target: 'distribution' };
  }
  if (/\b(refer|invite|affiliate)\b/.test(lower)) {
    return { label: 'Open Referral Programs', type: 'tab', target: 'referrals' };
  }
  if (/\b(payout|withdraw|balance|earnings)\b/.test(lower)) {
    return { label: 'Open Payouts Tab', type: 'tab', target: 'payouts' };
  }
  if (/\b(blast|billion|traffic|analytics|world population)\b/.test(lower)) {
    return { label: 'Open Traffic & Data', type: 'tab', target: 'analytics' };
  }
  if (/\b(shuttle|indrive|ride|taxi|airport)\b/.test(lower)) {
    return { label: 'Open Island Shuttles', type: 'tab', target: 'shuttles' };
  }
  if (/\b(scroll feed|reels|shorts)\b/.test(lower)) {
    return { label: 'Open Live Scroll Feed', type: 'tab', target: 'scrollfeed' };
  }
  if (/\b(marketplace|shop|merch|buy)\b/.test(lower)) {
    return { label: 'Open Marketplace', type: 'tab', target: 'marketplace' };
  }
  if (/\b(fresh air|owna gun)\b/.test(lower)) {
    return { label: 'Open DJ Fresh Air', type: 'tab', target: 'freshair' };
  }
  if (/\b(spvzo|trapaneur|wicked and bad)\b/.test(lower)) {
    return { label: 'Open Spvzo x Trapaneur', type: 'tab', target: 'spvzotrapaneur' };
  }
  return undefined;
}

function getTextClient(): GoogleGenAI | null {
  if (textAi) return textAi;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function getAudioClient(): GoogleGenAI | null {
  if (audioAi) return audioAi;
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}

function sanitizeForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/#{1,6}\s*/g, '')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[•|]/g, ', ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, MAX_TTS_CHARS);
}

function extractCitations(interaction: { steps?: Array<Record<string, unknown>> }): GroundedSource[] {
  const sources: GroundedSource[] = [];
  const seen = new Set<string>();
  for (const step of interaction.steps ?? []) {
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      for (const block of step.content as Array<Record<string, unknown>>) {
        if (block?.type === 'text' && Array.isArray(block.annotations)) {
          for (const ann of block.annotations as Array<Record<string, unknown>>) {
            if (ann?.type === 'url_citation' && typeof ann.url === 'string' && ann.url.startsWith('http')) {
              const url = ann.url;
              if (seen.has(url)) continue;
              seen.add(url);
              sources.push({
                url,
                title:
                  typeof ann.title === 'string' && ann.title.trim()
                    ? ann.title.trim()
                    : (() => {
                        try {
                          return new URL(url).hostname.replace(/^www\./, '');
                        } catch {
                          return 'Source';
                        }
                      })(),
              });
            }
          }
        }
      }
    }
  }
  return sources.slice(0, 6);
}

export function registerGemiPulseBrainRoutes(app: Express): void {
  // Deep AI Brain Chat (supports both GemiPulse and ARU personas + live Google Search grounding)
  app.post('/api/gemipulse/chat', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as {
        message?: unknown;
        history?: unknown;
        context?: unknown;
        speaker?: unknown;
      };

      const speaker: HostSpeaker = body.speaker === 'aru' ? 'aru' : 'gemipulse';
      const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
      if (!rawMessage) {
        return res.status(400).json({ error: 'Please enter a message.' });
      }
      if (rawMessage.length > MAX_MESSAGE_CHARS) {
        return res.status(400).json({
          error: `Message is too long (max ${MAX_MESSAGE_CHARS} characters).`,
        });
      }

      const ai = getTextClient();
      if (!ai) {
        return res.status(503).json({
          error: 'Please select a Gemini API key in Settings > Secrets.',
        });
      }

      const rawHistory = Array.isArray(body.history) ? body.history : [];
      const history: IncomingTurn[] = rawHistory
        .filter(
          (item): item is IncomingTurn =>
            Boolean(item) &&
            typeof item === 'object' &&
            ((item as IncomingTurn).sender === 'visitor' || (item as IncomingTurn).sender === 'gemipulse') &&
            typeof (item as IncomingTurn).text === 'string' &&
            (item as IncomingTurn).text.trim().length > 0,
        )
        .slice(-MAX_HISTORY_TURNS)
        .map((item) => ({
          sender: item.sender,
          text: item.text.trim().slice(0, 2000),
        }));

      const ctx = (body.context && typeof body.context === 'object' ? body.context : {}) as IncomingContext;
      const contextLines: string[] = [];
      if (ctx.activeTab && typeof ctx.activeTab === 'string') {
        contextLines.push(`Active tab: ${ctx.activeTab.slice(0, 80)}`);
      }
      if (ctx.currentStopTitle && typeof ctx.currentStopTitle === 'string') {
        contextLines.push(`Host is currently standing at/demonstrating: ${ctx.currentStopTitle.slice(0, 140)}`);
      }
      if (ctx.currentStopDetail && typeof ctx.currentStopDetail === 'string') {
        contextLines.push(`Section details: ${ctx.currentStopDetail.slice(0, 280)}`);
      }
      if (ctx.pageTitle && typeof ctx.pageTitle === 'string') {
        contextLines.push(`Browser page title: ${ctx.pageTitle.slice(0, 140)}`);
      }

      const baseInstruction = speaker === 'aru' ? ARU_SYSTEM_INSTRUCTION : GEMIPULSE_SYSTEM_INSTRUCTION;
      const systemInstruction =
        contextLines.length > 0
          ? `${baseInstruction}\n\n### Live Page Context\n${contextLines.map((l) => `- ${l}`).join('\n')}`
          : baseInstruction;

      const inputTurns = [
        ...history.map((turn) => ({
          type: (turn.sender === 'visitor' ? 'user_input' : 'model_output') as 'user_input' | 'model_output',
          content: [{ type: 'text' as const, text: turn.text }],
        })),
        {
          type: 'user_input' as const,
          content: [{ type: 'text' as const, text: rawMessage }],
        },
      ];

      let interaction: {
        output_text?: string;
        steps?: Array<Record<string, unknown>>;
      };

      try {
        interaction = (await ai.interactions.create({
          model: 'gemini-helium',
          input: inputTurns,
          system_instruction: systemInstruction,
          tools: [{ type: 'google_search' }],
          store: false,
        })) as unknown as {
          output_text?: string;
          steps?: Array<Record<string, unknown>>;
        };
      } catch (firstErr) {
        const errMsg = firstErr instanceof Error ? firstErr.message : String(firstErr);
        if (/403|401|API_KEY_INVALID|PERMISSION_DENIED|429|RESOURCE_EXHAUSTED/i.test(errMsg)) {
          throw firstErr;
        }
        interaction = (await ai.interactions.create({
          model: 'gemini-helium',
          input: inputTurns,
          system_instruction: systemInstruction,
          store: false,
        })) as unknown as {
          output_text?: string;
          steps?: Array<Record<string, unknown>>;
        };
      }

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: 'Returned an empty response. Please try asking again.',
        });
      }

      const sources = extractCitations(interaction);
      const suggestedAction = detectSuggestedAction(rawMessage);

      return res.json({
        reply,
        speaker,
        sources,
        suggestedAction,
        model: 'gemini-helium',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unexpected upstream error';
      console.error('[Host Brain] error:', msg);

      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        return res.status(429).json({
          error:
            'Hit a temporary quota limit. Please try again in a moment or check your billing-enabled API key in Settings > Secrets.',
        });
      }
      if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(msg)) {
        return res.status(403).json({
          error: 'Please check your Gemini API key in Settings > Secrets.',
        });
      }
      return res.status(502).json({
        error: 'Could not reach the AI brain right now. Please try again.',
      });
    }
  });

  // Real Natural Voice TTS (gemini-3.8-flash-lite-tts on v1beta) for both GemiPulse & ARU
  app.post('/api/gemipulse/speak', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as { text?: unknown; speaker?: unknown };
      const speaker: HostSpeaker = body.speaker === 'aru' ? 'aru' : 'gemipulse';
      const rawText = typeof body.text === 'string' ? body.text : '';
      const spokenText = sanitizeForSpeech(rawText);

      if (!spokenText) {
        return res.status(400).json({ error: 'No text provided to speak.' });
      }

      const voice = speaker === 'aru' ? 'Kore' : 'Zephyr';
      const style =
        speaker === 'aru'
          ? 'Warm, confident, articulate Caribbean executive brand host'
          : 'Upbeat, bright, charismatic crystal DJ host welcoming visitors';

      const cacheKey = `${speaker}:${spokenText}`;
      const cached = ttsCache.get(cacheKey);
      if (cached) {
        return res.json({
          audioBase64: cached,
          mimeType: 'audio/wav',
          voice,
          speaker,
          cached: true,
        });
      }

      const client = getAudioClient();
      if (!client) {
        return res.status(503).json({
          error: 'Voice API is not configured. Please check Settings > Secrets.',
        });
      }

      const interaction = await client.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: spokenText,
            annotations: [
              {
                type: 'speech_metadata',
                style,
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: 'en-US',
              voice,
            },
          ],
        },
        store: false,
      });

      const audioBase64 = interaction.output_audio?.data;
      if (!audioBase64) {
        return res.status(502).json({ error: 'No voice audio was generated.' });
      }

      if (ttsCache.size >= MAX_TTS_CACHE_ITEMS) {
        const oldestKey = ttsCache.keys().next().value;
        if (oldestKey) ttsCache.delete(oldestKey);
      }
      ttsCache.set(cacheKey, audioBase64);

      return res.json({
        audioBase64,
        mimeType: interaction.output_audio?.mime_type || 'audio/wav',
        voice,
        speaker,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Voice generation error';
      console.error('[Host TTS] error:', msg);
      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        return res.status(429).json({ error: 'Voice quota limit reached. Try again shortly.' });
      }
      if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(msg)) {
        return res.status(403).json({ error: 'Please check your Gemini API key in Settings > Secrets.' });
      }
      return res.status(502).json({ error: 'Voice could not be generated right now.' });
    }
  });
}
