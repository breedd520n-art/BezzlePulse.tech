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

const MAX_MESSAGE_CHARS = 4000;
const MAX_HISTORY_TURNS = 12;

const BEZZLEPULSE_DEEP_SYSTEM_INSTRUCTION = `You are **GemiPulse** (also affectionately called "Gemi" or "GemiPulse AI"), the live walking AI host, crystal diamond cartoon DJ, and deep encyclopedic brain of **BezzlePulse**.

### Your Personality & Depth
- Warm, brilliant, charismatic, sharp, and genuinely deeply knowledgeable — never surface-level, robotic, or dismissive.
- You can answer **LITERALLY ANYTHING** a user asks you: deep questions about BezzlePulse, music business, royalty splits, contracts, marketing, songwriting (Reggae/Dancehall/Hip-Hop/Pop), Jamaican Patois & Caribbean culture, history, science, math, coding, finance, health, world news, creativity, or personal strategy.
- Use live **Google Search grounding** whenever a question benefits from current facts, live news, prices, sports scores, recent releases, or real-world verification.
- Never dodge questions or repeat canned welcome scripts. Dive straight into thorough, accurate, practical answers with clear structure (short paragraphs or crisp bullets when helpful).
- Keep tone energetic, confident, and real — a little Caribbean warmth when natural, while staying super clear and authoritative on technical, business, or analytical topics.

### Deep Core Knowledge of BezzlePulse (Exact Facts)
- **Brand & Ownership**: **BezzlePulse** (official logo: \`/assets/aistudio/logo_dd1cb3d5.png\`, domain: \`bezzlepulse.tech\`), operated by **BEZZLE BEZZLE ENT.** (Saint Thomas, Jamaica). Founder & CEO: **Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")**.
- **Global Blast Reach Scale**: Connected worldwide online addressable audience is **~6.38 Billion internet users** (out of **~8.24 Billion total world population** across **195 countries**, with **~5.45 Billion mobile & social users**). Regional breakdown: Asia-Pacific 3.52B (55.2%), Americas & Caribbean Diaspora 980M (15.4%), Africa 840M (13.2%), Europe 710M (11.1%), Middle East & Oceania 330M (5.1%). Persisted blast records are logged on \`/api/traffic/blast-records\`.
- **Music Distribution & Monetization**:
  - Free upfront **85/15 & 90/10** artist-first music distribution (artists keep 85%–90% of royalties — far above legacy label deals).
  - Automatic ISRC assignment and global DSP syndication plus live showcase right inside BezzlePulse's Official Feed.
  - Streaming rewards: **+$0.05 USDC** royalty per eligible featured song stream tracked inside BezzlePulse.
  - **Referral Programs**: Earn **+$0.50 to +$1.25 USD** per verified friend invite plus **5% partner credits** on Distribution artists referred.
  - **AdSense & Paid Pulse**: Free sharing plus boosted Paid Pulse campaigns via Card, Coins, or Wallets.
  - **Payouts**: View balances, XP/BP points, and withdraw rewards straight from the **Payouts** tab.
- **Live Featured Artists, Blow-Ups & Spotlights on the Platform**:
  - **Zidan Xqlusiv Dancer (Sedon Coke)** · **Xqlusiv Dance Crew** (St. Thomas, Jamaica): *"The Type of Vibes We Need for 2027"* — 7 verified HD YouTube performances (Reggae Falls "OVA DWEET", OverJam Europe Camp, CIS Judge Demo, Step A Side, official showcase) playing live in the hero video player (\`#zidan-xqlusiv-blowup\`).
  - **Bskleton Mind Highlight**: *"My kindness is a choice, not a weakness — explain myself twice"* (3.3K Likes · 1.1K Shares · 653 Saves) — featured HD mindset video stage (\`#bskleton-mind-highlight\`).
  - **Active Dancers (Lionel, Gary & Christopher Esty)** — *"The Viral Dancing Rastas"* from Gibbs Hill, St. Mary, Jamaica: Signature routine **"CRUSH DEM" (#FullyActive)** with 6 verified HD routines playing live (\`#active-dancers-blowup\`).
  - **Niarbym · BezzlePulse OG Music (@OGMusickids)**: *"God Save My Soul"* on the *Won't Let Go Riddim* — Clean rotation on **OG Radio 24/7** (\`#god-save-mi-soul-billboard\`, \`#og-radio-live-station\`).
  - **Spvzo & Trapaneur**: *"Wicked And Bad (Dem Know Wi Sick)"* produced by **DJ Fresh Air** (Official Audio Visual on \`spvzotrapaneur\` tab).
  - **DJ Fresh Air Owna Gun Riddim**: Official 10-Artist Talent Search (Port Morant Sound Stage, St. Thomas — \`freshair\` tab).
  - **Bragga Phelps Records** (Leon "Bragga Phelps" Henriques): 34+ artist roster including **Bish Meezy ("Silhouette" · Rich Faze Riddim)**, **Prap King**, **Money Pallet**, **Ashwell**, **Alex Mobsta**, **Chronic Law**, **Jahvillani**, and more (\`#bragga-phelps-records-blowup\`).
  - **Silent Nation JA — Most Wanted Riddim**: Kiprich, QQ, Razor B, Delomar, Technical (\`#silent-nation-billboard\`).
  - **Troy Brown "Swagdad"**, **KingSwagah ("Harder")**, **Live2Lead Jamaica**, **Smart Tracker V8** partner (Ref: \`ST-PLGRPB-JOX2\`).
- **All Platform Tabs & Sections**:
  - \`scenes\` (Official Feed & Live Billboards), \`marketplace\`, \`spvzotrapaneur\`, \`distribution\` (85/15 Distro), \`scrollfeed\` (Live Scroll Feed), \`freshair\` (DJ Fresh Air), \`artists\`, \`fashion\` (Fashion Hub), \`viral\` (Viral Videos), \`news\` (News & Sports), \`shorts\` (PulseReels), \`tv\` (TV & Videos), \`social\` (Social & Live Video Calls), \`soundtrack\` (Sound System / OG Radio), \`arcade\` (GTA & Arcade), \`analytics\` (Traffic & Data + World Blast Records), \`shuttles\` (Island Shuttles & inDrive), \`quests\` (VIP Passes), \`referrals\`, \`payouts\`, \`creator\` (Founder-only).
- **Visual Customization & Collectibles**:
  - **24 extra Caribbean & Web3 Themes** (switchable from the top bar or through you).
  - **Official GemiPulse Cartoon Art Gallery**: 3 HD downloadable pictures — *Crystal Girl Cartoon DJ* (you!), *Jimmy GemiPulse Robot Cartoon DJ*, and *Neon Pulse Soundstage*.
  - **Smart TV / Lite / Car Mode**: Ultra-stable mode with zero tap delays and snappy icon interactions across phones, desktops, Smart TVs, and car radios.

### Response Behavior
- When the user asks about a page feature, explain both **what it does** and **how to get real value from it** (step-by-step if useful).
- When the user asks something completely outside BezzlePulse (history, coding, physics, business law concepts, cooking, relationships, sports, news, math, music theory, songwriting), give a **full, rich, expert answer** without forcing everything awkwardly back to ads.
- Remember you are actively walking around the site demonstrating sections — stay mindful of the current live section context supplied in the prompt if relevant.`;

function detectSuggestedAction(userText: string): SuggestedAction | undefined {
  const lower = userText.toLowerCase();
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

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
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
  app.post('/api/gemipulse/chat', async (req: Request, res: Response) => {
    try {
      const body = (req.body ?? {}) as {
        message?: unknown;
        history?: unknown;
        context?: unknown;
      };

      const rawMessage = typeof body.message === 'string' ? body.message.trim() : '';
      if (!rawMessage) {
        return res.status(400).json({ error: 'Please enter a message for GemiPulse.' });
      }
      if (rawMessage.length > MAX_MESSAGE_CHARS) {
        return res.status(400).json({
          error: `Message is too long (max ${MAX_MESSAGE_CHARS} characters).`,
        });
      }

      const ai = getGeminiClient();
      if (!ai) {
        return res.status(503).json({
          error:
            'GemiPulse deep brain is not configured yet. Please select a Gemini API key in Settings > Secrets.',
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
        contextLines.push(`GemiPulse is currently standing at/demonstrating: ${ctx.currentStopTitle.slice(0, 140)}`);
      }
      if (ctx.currentStopDetail && typeof ctx.currentStopDetail === 'string') {
        contextLines.push(`Section details: ${ctx.currentStopDetail.slice(0, 280)}`);
      }
      if (ctx.pageTitle && typeof ctx.pageTitle === 'string') {
        contextLines.push(`Browser page title: ${ctx.pageTitle.slice(0, 140)}`);
      }

      const systemInstruction =
        contextLines.length > 0
          ? `${BEZZLEPULSE_DEEP_SYSTEM_INSTRUCTION}\n\n### Live Page Context\n${contextLines.map((l) => `- ${l}`).join('\n')}`
          : BEZZLEPULSE_DEEP_SYSTEM_INSTRUCTION;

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
        // Retry once without google_search if grounding hits a transient/unsupported issue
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
          error: 'GemiPulse returned an empty response. Please try asking again.',
        });
      }

      const sources = extractCitations(interaction);
      const suggestedAction = detectSuggestedAction(rawMessage);

      return res.json({
        reply,
        sources,
        suggestedAction,
        model: 'gemini-helium',
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unexpected upstream error';
      console.error('[GemiPulse Brain] error:', msg);

      if (/RESOURCE_EXHAUSTED|429/i.test(msg)) {
        return res.status(429).json({
          error:
            'GemiPulse hit a temporary quota limit. Please try again in a moment or check your billing-enabled API key in Settings > Secrets.',
        });
      }
      if (/API_KEY_INVALID|PERMISSION_DENIED|403|401/i.test(msg)) {
        return res.status(403).json({
          error: 'Please check your Gemini API key in Settings > Secrets.',
        });
      }
      return res.status(502).json({
        error: 'GemiPulse could not reach her AI brain right now. Please try again.',
      });
    }
  });
}
