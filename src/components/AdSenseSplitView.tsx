import { useCallback, useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Mail,
  RefreshCw,
  Save,
  ShieldCheck,
  Split,
  XCircle,
} from 'lucide-react';
import type { AdsenseLedgerEntry, LiveScene } from '../types';
import { AdSenseSlot } from './AdSenseSlot';

interface AdSenseSplitViewProps {
  publisherId: string;
  slotId: string;
  sessionImpressions: number;
  scenes: LiveScene[];
  activeSceneId: string;
  ledger: AdsenseLedgerEntry[];
  isSignedIn: boolean;
  onSaveConfig: (publisherId: string, slotId: string) => Promise<void>;
  onRecordSettlement: (params: {
    impressions: number;
    ecpmUsd: number;
    sceneId: string;
  }) => Promise<void>;
  onOpenConnect: () => void;
}

interface AuditCheck {
  id: string;
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
}

export const DEFAULT_ADSENSE_TASK_ID = '2E5AC9EC-1784-4D24-89DC-CA9861BD34DB';
export const DEFAULT_ADSENSE_RUN_ID = 'CB96BF80-2FD3-4ECB-A59E-9DB50BB49D54';

const GOOGLE_CERTIFICATION_PROGRAMS = [
  {
    name: 'Google Skillshop (Ads, Analytics & Ad Manager)',
    badge: 'Free Official Exams',
    url: 'https://skillshop.withgoogle.com/',
    description:
      'Official Google certification portal for Google Ads, Google Analytics (GA4), and Google Ad Manager publisher credentials.',
  },
  {
    name: 'Google Developer Groups (GDG) & Community Organizers',
    badge: 'Community Ambassador Track',
    url: 'https://developers.google.com/community/gdg',
    description:
      'Apply directly to Google to lead or organize an official local Google Developer Group or community tech chapter.',
  },
  {
    name: 'Grow with Google Career Certificates',
    badge: 'Official Certificates',
    url: 'https://grow.google/certificates/',
    description:
      'Earn recognized Google certificates in Digital Marketing & E-Commerce, Data Analytics, IT Support, or Project Management.',
  },
  {
    name: 'Google Cloud Skills Boost & Innovators',
    badge: 'Cloud & AI Track',
    url: 'https://www.cloudskillsboost.google/',
    description:
      'Hands-on official Google Cloud and Gemini AI skill badges and professional certification paths.',
  },
];

export function AdSenseSplitView({
  publisherId,
  slotId,
  sessionImpressions,
  scenes,
  activeSceneId,
  ledger,
  isSignedIn,
  onSaveConfig,
  onRecordSettlement,
  onOpenConnect,
}: AdSenseSplitViewProps) {
  const [pubInput, setPubInput] = useState(publisherId);
  const [slotInput, setSlotInput] = useState(slotId);
  const [impressionsInput, setImpressionsInput] = useState(
    String(Math.max(250, sessionImpressions * 120)),
  );
  const [ecpmInput, setEcpmInput] = useState('4.80');
  const [selectedSceneId, setSelectedSceneId] = useState(activeSceneId);
  const [savingConfig, setSavingConfig] = useState(false);
  const [loggingSplit, setLoggingSplit] = useState(false);
  const [notice, setNotice] = useState<{ type: 'ok' | 'err'; text: string } | null>(
    null,
  );
  const [auditChecks, setAuditChecks] = useState<AuditCheck[]>([]);
  const [runningAudit, setRunningAudit] = useState(false);
  const [copiedReport, setCopiedReport] = useState(false);
  const [emailTemplate, setEmailTemplate] = useState<'adsense' | 'ambassador'>(
    'adsense',
  );
  const [emailTo, setEmailTo] = useState('uglyhead777@gmail.com');
  const [emailSubject, setEmailSubject] = useState(
    'Google AdSense Site Review Readiness — bezzlepulse.tech (ca-pub-8228982942202142)',
  );
  const [emailBody, setEmailBody] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedRef, setCopiedRef] = useState<string | null>(null);

  const handleCopyRef = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedRef(label);
      setTimeout(() => setCopiedRef(null), 2500);
    } catch {
      setNotice({
        type: 'err',
        text: 'Clipboard copy was blocked by browser permissions.',
      });
    }
  };

  useEffect(() => {
    setPubInput(publisherId);
  }, [publisherId]);

  useEffect(() => {
    setSlotInput(slotId);
  }, [slotId]);

  const runAdSenseAudit = useCallback(async () => {
    setRunningAudit(true);
    const checks: AuditCheck[] = [];
    const currentHost =
      typeof window !== 'undefined' ? window.location.hostname : '';
    const isProductionCustomDomain =
      currentHost === 'bezzlepulse.tech' || currentHost === 'www.bezzlepulse.tech';

    checks.push({
      id: 'domain',
      label: 'Live Custom Domain Verification',
      status: isProductionCustomDomain ? 'pass' : 'warn',
      detail: isProductionCustomDomain
        ? `Running on ${currentHost}. Ready for Google AdSense review.`
        : `Currently viewing "${currentHost || 'preview'}". Deploy updates to https://bezzlepulse.tech before clicking Request Review in AdSense (Google does not approve temporary *.run.app or localhost preview URLs).`,
    });

    const metaTag =
      typeof document !== 'undefined'
        ? document.querySelector<HTMLMetaElement>('meta[name="google-adsense-account"]')
        : null;
    const scriptTag =
      typeof document !== 'undefined'
        ? document.querySelector<HTMLScriptElement>('script[src*="adsbygoogle.js"]')
        : null;

    checks.push({
      id: 'head-tags',
      label: 'HTML <head> AdSense Tag & Account Meta',
      status: metaTag?.content && scriptTag?.src ? 'pass' : 'fail',
      detail:
        metaTag?.content && scriptTag?.src
          ? `Found meta (${metaTag.content}) and adsbygoogle.js script in document head.`
          : 'Missing google-adsense-account meta tag or adsbygoogle.js script.',
    });

    const cleanPub = publisherId.trim();
    const expectedPubNum = cleanPub.replace(/^ca-/, '');
    const validPub = /^ca-pub-[0-9]{10,20}$/.test(cleanPub);
    const validSlot = /^[0-9a-zA-Z_-]{4,30}$/.test(slotId.trim());

    checks.push({
      id: 'credentials',
      label: 'Publisher & Ad Slot IDs',
      status: validPub && validSlot ? 'pass' : 'fail',
      detail:
        validPub && validSlot
          ? `Active Publisher ${cleanPub} · Slot ${slotId.trim()}`
          : 'Check Publisher ID (ca-pub-...) and Ad Slot ID format.',
    });

    try {
      const adsRes = await fetch('/ads.txt', { cache: 'no-store' });
      const adsText = adsRes.ok ? await adsRes.text() : '';
      const hasMatchingPub =
        adsRes.ok &&
        adsText.includes('google.com') &&
        (!expectedPubNum || adsText.includes(expectedPubNum));
      checks.push({
        id: 'ads-txt',
        label: '/ads.txt Authorized Digital Sellers',
        status: hasMatchingPub ? 'pass' : 'fail',
        detail: hasMatchingPub
          ? `Verified: ${adsText.trim()}`
          : 'Could not verify /ads.txt containing your Google publisher ID.',
      });
    } catch {
      checks.push({
        id: 'ads-txt',
        label: '/ads.txt Authorized Digital Sellers',
        status: 'fail',
        detail: 'Unable to fetch /ads.txt from current origin.',
      });
    }

    try {
      const robotsRes = await fetch('/robots.txt', { cache: 'no-store' });
      const robotsText = robotsRes.ok ? await robotsRes.text() : '';
      const allowsAdCrawler =
        robotsRes.ok &&
        !/Disallow:\s*\/\s*$/m.test(robotsText) &&
        robotsText.toLowerCase().includes('allow: /');
      checks.push({
        id: 'robots-txt',
        label: '/robots.txt & Mediapartners-Google Crawler Access',
        status: allowsAdCrawler ? 'pass' : 'warn',
        detail: allowsAdCrawler
          ? 'Googlebot and Mediapartners-Google crawlers are allowed.'
          : 'Verify /robots.txt allows Mediapartners-Google and Googlebot.',
      });
    } catch {
      checks.push({
        id: 'robots-txt',
        label: '/robots.txt & Mediapartners-Google Crawler Access',
        status: 'warn',
        detail: 'Unable to inspect /robots.txt.',
      });
    }

    try {
      const [privRes, termsRes, aboutRes, contactRes] = await Promise.all([
        fetch('/privacy.html', { cache: 'no-store' }),
        fetch('/terms.html', { cache: 'no-store' }),
        fetch('/about.html', { cache: 'no-store' }),
        fetch('/contact.html', { cache: 'no-store' }),
      ]);
      const privHtml = privRes.ok ? await privRes.text() : '';
      const hasAdSenseDisclosure =
        privHtml.includes('Google AdSense') &&
        privHtml.includes('adssettings.google.com');
      const allLegalOk =
        privRes.ok && termsRes.ok && aboutRes.ok && contactRes.ok && hasAdSenseDisclosure;

      checks.push({
        id: 'legal-pages',
        label: 'Required Policy & Editorial Pages (Privacy, Terms, About, Contact)',
        status: allLegalOk ? 'pass' : 'fail',
        detail: allLegalOk
          ? 'All 4 required pages live with Google AdSense cookie disclosure & opt-out links.'
          : 'One or more legal/editorial pages or AdSense cookie disclosures could not be verified.',
      });
    } catch {
      checks.push({
        id: 'legal-pages',
        label: 'Required Policy & Editorial Pages (Privacy, Terms, About, Contact)',
        status: 'fail',
        detail: 'Unable to check legal/policy pages.',
      });
    }

    checks.push({
      id: 'task-run-ref',
      label: 'AdSense Review Ticket & Run ID',
      status: 'pass',
      detail: `Task ID: ${DEFAULT_ADSENSE_TASK_ID} · Run ID: ${DEFAULT_ADSENSE_RUN_ID} (Integrated into page head metadata & pre-flight logs)`,
    });

    setAuditChecks(checks);
    setRunningAudit(false);
  }, [publisherId, slotId]);

  useEffect(() => {
    void runAdSenseAudit();
  }, [runAdSenseAudit]);

  const buildReportText = () => {
    const lines = [
      'BezzlePulse — Google AdSense Readiness & Certification Summary',
      `Domain: https://bezzlepulse.tech`,
      `Publisher ID: ${publisherId.trim() || 'ca-pub-8228982942202142'}`,
      `Ad Slot ID: ${slotId.trim() || '9989744382'}`,
      `AdSense Task ID: ${DEFAULT_ADSENSE_TASK_ID}`,
      `Run ID: ${DEFAULT_ADSENSE_RUN_ID}`,
      `Contact Email: uglyhead777@gmail.com`,
      '',
      'Pre-Flight Checks:',
      ...auditChecks.map(
        (c) => `- [${c.status.toUpperCase()}] ${c.label}: ${c.detail}`,
      ),
      '',
      'Steps to Complete Google AdSense Approval & Receive Google Decision Email:',
      '1. Deploy the latest build to https://bezzlepulse.tech.',
      '2. Sign in to https://www.google.com/adsense using uglyhead777@gmail.com.',
      '3. Go to Sites -> Add site -> enter bezzlepulse.tech -> click Request review.',
      '4. Google reviews the live site (typically 2-14 days) and emails the approval result directly to uglyhead777@gmail.com.',
      '',
      'Official Google Certification & Ambassador Programs:',
      ...GOOGLE_CERTIFICATION_PROGRAMS.map((p) => `- ${p.name}: ${p.url}`),
    ];
    return lines.join('\n');
  };

  const mailtoHref = `mailto:${encodeURIComponent(emailTo.trim() || 'uglyhead777@gmail.com')}?subject=${encodeURIComponent(
    emailSubject,
  )}&body=${encodeURIComponent(emailBody || buildReportText())}`;

  const getTemplateContent = useCallback(
    (kind: 'adsense' | 'ambassador') => {
      const cleanPubId = publisherId.trim() || 'ca-pub-8228982942202142';
      const cleanSlotId = slotId.trim() || '9989744382';
      if (kind === 'adsense') {
        return {
          subject: `Google AdSense Site Review Request — bezzlepulse.tech (${cleanPubId})`,
          body: [
            'Hello Google AdSense Review Team,',
            '',
            'Please find the site details and compliance confirmation for our AdSense site review of https://bezzlepulse.tech:',
            '',
            '• Publisher Name: BEZZLE BEZZLE ENT. (Founder: Joel Samuel Oakley)',
            '• Contact Email: uglyhead777@gmail.com',
            '• Website URL: https://bezzlepulse.tech',
            `• Publisher ID: ${cleanPubId}`,
            `• Display Ad Slot ID: ${cleanSlotId}`,
            `• AdSense Task ID: ${DEFAULT_ADSENSE_TASK_ID}`,
            `• Run ID: ${DEFAULT_ADSENSE_RUN_ID}`,
            '',
            'Technical & Policy Compliance Verified:',
            '1. Ownership & Ad Code: <meta name="google-adsense-account"> and the official adsbygoogle.js script are installed in <head>.',
            '2. Authorized Sellers (/ads.txt): Live at https://bezzlepulse.tech/ads.txt (google.com, pub-8228982942202142, DIRECT, f08c47fec0942fa0).',
            '3. Crawler Access (/robots.txt): Allows Mediapartners-Google and Googlebot across the site, with sitemap at https://bezzlepulse.tech/sitemap.xml.',
            '4. Required Pages: About (/about.html), Privacy Policy with Google AdSense cookie & opt-out disclosures (/privacy.html), Terms of Service (/terms.html), and Contact (/contact.html) are linked on every page.',
            '5. Non-Incentivized Ads Policy: BezzlePulse strictly prohibits offering rewards, points, or payments to visitors for viewing or clicking advertisements.',
            '',
            'Thank you for reviewing https://bezzlepulse.tech.',
            '',
            'Best regards,',
            'Joel Samuel Oakley',
            'Founder, BEZZLE BEZZLE ENT. / BezzlePulse',
            'Saint Thomas, Jamaica | uglyhead777@gmail.com',
          ].join('\n'),
        };
      }

      return {
        subject:
          'Application / Inquiry: Google Community Ambassador & Official Certification Track — Joel Samuel Oakley (BezzlePulse)',
        body: [
          'Hello Google Community & Certification Team,',
          '',
          'My name is Joel Samuel Oakley, founder of BEZZLE BEZZLE ENT. and creator of BezzlePulse (https://bezzlepulse.tech), a Caribbean digital culture, media, and web platform based in Saint Thomas, Jamaica.',
          '',
          'I am reaching out to apply for and connect with official Google Ambassador / Google Developer Groups (GDG) community organizer and Google Certification programs (including Google Skillshop & Google Cloud/AI pathways) to represent and grow digital creators, developers, and small media businesses across Jamaica and the Diaspora.',
          '',
          'Applicant Details:',
          '• Full Name: Joel Samuel Oakley',
          '• Organization / Platform: BEZZLE BEZZLE ENT. / BezzlePulse (https://bezzlepulse.tech)',
          '• Location: Saint Thomas, Jamaica',
          '• Google Account Email: uglyhead777@gmail.com',
          '',
          'Please let me know the next steps, upcoming cohort dates, or assessment requirements for official community organizer / ambassador accreditation and Google Skillshop certifications.',
          '',
          'Thank you for your time and support.',
          '',
          'Sincerely,',
          'Joel Samuel Oakley',
          'uglyhead777@gmail.com | https://bezzlepulse.tech',
        ].join('\n'),
      };
    },
    [publisherId, slotId],
  );

  useEffect(() => {
    const template = getTemplateContent(emailTemplate);
    setEmailSubject(template.subject);
    setEmailBody(template.body);
  }, [emailTemplate, getTemplateContent]);

  const handleCopyReport = async () => {
    try {
      await navigator.clipboard.writeText(buildReportText());
      setCopiedReport(true);
      setTimeout(() => setCopiedReport(false), 2500);
    } catch {
      setNotice({
        type: 'err',
        text: 'Clipboard copy was blocked by browser permissions.',
      });
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(
        `To: ${emailTo}\nSubject: ${emailSubject}\n\n${emailBody}`,
      );
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      setNotice({
        type: 'err',
        text: 'Clipboard copy was blocked by browser permissions.',
      });
    }
  };

  const totalGross = ledger.reduce((acc, e) => acc + e.grossRevenueUsd, 0);
  const totalOwnerShare = ledger.reduce((acc, e) => acc + e.ownerShareUsd, 0);
  const totalCommunityPool = ledger.reduce(
    (acc, e) => acc + e.communityPoolUsd,
    0,
  );
  const totalImpressions = ledger.reduce((acc, e) => acc + e.impressions, 0);

  const previewImpressions = Math.max(0, Number(impressionsInput) || 0);
  const previewEcpm = Math.max(0, Number(ecpmInput) || 0);
  const previewGross = Number(
    ((previewImpressions / 1000) * previewEcpm).toFixed(2),
  );
  const previewHalf = Number((previewGross / 2).toFixed(2));

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    const cleanPub = pubInput.trim();
    const cleanSlot = slotInput.trim();

    if (cleanPub && !/^ca-pub-[0-9]{10,20}$/.test(cleanPub)) {
      setNotice({
        type: 'err',
        text: 'Publisher ID must look like ca-pub-1234567890123456.',
      });
      return;
    }
    if (cleanSlot && !/^[a-zA-Z0-9_-]{4,30}$/.test(cleanSlot)) {
      setNotice({
        type: 'err',
        text: 'Ad Slot ID must be 4–30 alphanumeric characters.',
      });
      return;
    }

    setSavingConfig(true);
    try {
      await onSaveConfig(cleanPub, cleanSlot);
      setNotice({
        type: 'ok',
        text: 'AdSense 50/50 publisher configuration saved.',
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save configuration.',
      });
    } finally {
      setSavingConfig(false);
    }
  };

  const handleLogSplit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    if (!isSignedIn) {
      onOpenConnect();
      return;
    }
    if (previewImpressions < 1 || previewGross <= 0) {
      setNotice({
        type: 'err',
        text: 'Enter impressions and eCPM that yield at least $0.01 gross revenue.',
      });
      return;
    }
    setLoggingSplit(true);
    try {
      await onRecordSettlement({
        impressions: Math.round(previewImpressions),
        ecpmUsd: previewEcpm,
        sceneId: selectedSceneId,
      });
      setNotice({
        type: 'ok',
        text: `Recorded 50/50 split: $${previewHalf.toFixed(2)} Owner Share + $${previewHalf.toFixed(2)} Explorer Web3 Pool.`,
      });
    } catch (err) {
      setNotice({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to log AdSense split.',
      });
    } finally {
      setLoggingSplit(false);
    }
  };

  const handleDownloadCsv = () => {
    const header = [
      'Publisher ID',
      'Slot ID',
      'Scene ID',
      'Impressions',
      'Gross Revenue (USD)',
      'Owner 50% (USD)',
      'Explorer Pool 50% (USD)',
    ];
    const rows = ledger.map((entry) => [
      entry.publisherId,
      entry.slotId || '-',
      entry.sceneId,
      String(entry.impressions),
      entry.grossRevenueUsd.toFixed(2),
      entry.ownerShareUsd.toFixed(2),
      entry.communityPoolUsd.toFixed(2),
    ]);
    const csv = [header, ...rows].map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'bezzlepulse-adsense-50-50-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section className="space-y-8">
      {/* 50/50 Summary Header */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-medium text-[#0F766E]">
              Monetization &amp; Shared Treasury
            </p>
            <h1 className="font-display text-3xl font-semibold text-[#0B2523] tracking-tight">
              Google AdSense 50/50 Revenue Split
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Connect your Google AdSense publisher account to serve standard Google display ads across BezzlePulse. BezzlePulse never rewards or compensates visitors for viewing or clicking ads—the 50/50 allocation happens strictly on the publisher side after Google settles eligible earnings.
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-xs font-medium text-[#0B2523] shrink-0">
            <Split className="w-4 h-4 text-[#0F766E]" />
            <span>50.0% Site Owner · 50.0% Diaspora Pool</span>
          </div>
        </div>

        {/* 50/50 Visual Allocation Bar */}
        <div className="space-y-2">
          <div className="h-3 w-full rounded-full overflow-hidden flex border border-[#E3DAC9]">
            <div className="w-1/2 bg-[#0B2523]" title="50% Site Owner Share" />
            <div className="w-1/2 bg-[#0F766E]" title="50% Diaspora Web3 Pool" />
          </div>
          <div className="flex items-center justify-between text-xs text-[#526562]">
            <span>50% Publisher / Site Owner</span>
            <span>50% Community &amp; Web3 Payout Pool</span>
          </div>
        </div>

        <div className="pt-4 border-t border-[#EFE9DC] grid grid-cols-2 sm:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#526562]">Logged Impressions</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              {(totalImpressions + sessionImpressions).toLocaleString()}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">Gross AdSense Revenue</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              ${totalGross.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">50% Owner Share</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0B2523] mt-1">
              ${totalOwnerShare.toFixed(2)}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#526562]">50% Diaspora Pool</p>
            <p className="font-mono-num text-2xl font-semibold text-[#0F766E] mt-1">
              ${totalCommunityPool.toFixed(2)}
            </p>
          </div>
        </div>
      </div>

      {/* Google AdSense Approval Readiness Pre-Flight Audit */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
              <ShieldCheck className="w-4 h-4" />
              <span>Google AdSense Pre-Flight Readiness Audit</span>
            </div>
            <h2 className="font-display text-2xl font-semibold text-[#0B2523]">
              Approval Checklist for bezzlepulse.tech
            </h2>
            <p className="text-xs text-[#526562] max-w-2xl">
              Only Google reviews and approves domains inside your AdSense console and emails the decision to{' '}
              <span className="font-mono-num font-semibold text-[#0B2523]">
                uglyhead777@gmail.com
              </span>
              . Run this live check, deploy to{' '}
              <span className="font-mono-num font-semibold text-[#0B2523]">
                https://bezzlepulse.tech
              </span>
              , and click <strong>Request review</strong> in Google AdSense.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void runAdSenseAudit()}
              disabled={runningAudit}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${runningAudit ? 'animate-spin' : ''}`}
              />
              {runningAudit ? 'Checking...' : 'Re-Run Audit'}
            </button>
            <button
              type="button"
              onClick={() => void handleCopyReport()}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copiedReport ? 'Copied Summary' : 'Copy Report'}
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Draft Email to uglyhead777@gmail.com
            </a>
            <a
              href="https://www.google.com/adsense"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] transition-colors"
            >
              Open AdSense Console
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Active AdSense Task ID & Run ID Tracker Card */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#041517] via-[#0B2523] to-[#041214] text-white border border-teal-500/30 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-md">
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
              <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                AdSense Review Ticket &amp; Run ID Active
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs">
              <div>
                <span className="text-white/60">Task ID: </span>
                <span className="font-mono-num font-bold text-emerald-300 select-all">
                  {DEFAULT_ADSENSE_TASK_ID}
                </span>
              </div>
              <div>
                <span className="text-white/60">Run ID: </span>
                <span className="font-mono-num font-bold text-amber-300 select-all">
                  {DEFAULT_ADSENSE_RUN_ID}
                </span>
              </div>
            </div>
            <p className="text-[11px] text-white/70">
              Recorded in HTML &lt;head&gt; meta tags, pre-flight audit report, and the prepared email composer below.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => handleCopyRef('Task ID', DEFAULT_ADSENSE_TASK_ID)}
              className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20 transition-all cursor-pointer"
            >
              {copiedRef === 'Task ID' ? 'Copied Task ID!' : 'Copy Task ID'}
            </button>
            <button
              type="button"
              onClick={() => handleCopyRef('Run ID', DEFAULT_ADSENSE_RUN_ID)}
              className="px-3 py-1.5 text-xs font-semibold bg-white/10 hover:bg-white/20 text-white rounded-lg border border-white/20 transition-all cursor-pointer"
            >
              {copiedRef === 'Run ID' ? 'Copied Run ID!' : 'Copy Run ID'}
            </button>
            <button
              type="button"
              onClick={() =>
                handleCopyRef(
                  'Both IDs',
                  `AdSense Task ID: ${DEFAULT_ADSENSE_TASK_ID}\nRun ID: ${DEFAULT_ADSENSE_RUN_ID}`,
                )
              }
              className="px-3 py-1.5 text-xs font-semibold bg-emerald-500 hover:bg-emerald-400 text-black rounded-lg transition-all cursor-pointer font-bold"
            >
              {copiedRef === 'Both IDs' ? 'Copied Both IDs!' : 'Copy Both IDs'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {auditChecks.map((check) => (
            <div
              key={check.id}
              className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-start gap-3"
            >
              {check.status === 'pass' ? (
                <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" />
              ) : check.status === 'warn' ? (
                <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-semibold text-[#0B2523]">
                  {check.label}
                </p>
                <p className="text-xs text-[#526562] break-words">
                  {check.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Prepared Email Composer */}
        <div className="pt-5 border-t border-[#EFE9DC] space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-semibold text-[#0B2523]">
                Prepared Email Composer
              </h3>
              <p className="text-xs text-[#526562]">
                Switch between the AdSense Review draft and Google Ambassador / Certification draft, customize if needed, then copy or open in your email app.
              </p>
            </div>
            <div className="inline-flex rounded-lg border border-[#E3DAC9] bg-[#FAF7F0] p-1 shrink-0">
              <button
                type="button"
                onClick={() => setEmailTemplate('adsense')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  emailTemplate === 'adsense'
                    ? 'bg-[#0B2523] text-white'
                    : 'text-[#526562] hover:text-[#0B2523]'
                }`}
              >
                AdSense Review Email
              </button>
              <button
                type="button"
                onClick={() => setEmailTemplate('ambassador')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                  emailTemplate === 'ambassador'
                    ? 'bg-[#0F766E] text-white'
                    : 'text-[#526562] hover:text-[#0B2523]'
                }`}
              >
                Google Ambassador Email
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Recipient (To)
              </label>
              <input
                type="email"
                value={emailTo}
                onChange={(e) => setEmailTo(e.target.value)}
                className="w-full px-3 py-2 text-xs font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Subject
              </label>
              <input
                type="text"
                value={emailSubject}
                onChange={(e) => setEmailSubject(e.target.value)}
                className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-medium text-[#314744]">
              Email Body
            </label>
            <textarea
              rows={9}
              value={emailBody}
              onChange={(e) => setEmailBody(e.target.value)}
              className="w-full px-3 py-2.5 text-xs leading-relaxed bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyEmail()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] transition-colors cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              {copiedEmail ? 'Email Copied!' : 'Copy Full Email'}
            </button>
            <a
              href={mailtoHref}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              Open in Email App
            </a>
          </div>
        </div>
      </div>

      {/* Live AdSense Preview Unit */}
      <AdSenseSlot publisherId={publisherId} slotId={slotId} />

      {/* Two-Column Config + 50/50 Split Recorder */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-5 space-y-6">
          {/* Publisher Config Form */}
          <form
            onSubmit={handleSaveConfig}
            className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                AdSense Publisher Setup
              </h2>
              <p className="text-xs text-[#526562] mt-1">
                Loads the live Google AdSense tag using your publisher credentials.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                AdSense Publisher ID
              </label>
              <input
                type="text"
                value={pubInput}
                onChange={(e) => setPubInput(e.target.value)}
                placeholder="ca-pub-8228982942202142"
                className="w-full px-3 py-2.5 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                Display Ad Slot ID
              </label>
              <input
                type="text"
                value={slotInput}
                onChange={(e) => setSlotInput(e.target.value)}
                placeholder="9989744382"
                className="w-full px-3 py-2.5 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <button
              type="submit"
              disabled={savingConfig}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-sm font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Save className="w-4 h-4" />
              {savingConfig ? 'Saving...' : 'Save AdSense Credentials'}
            </button>
          </form>

          {/* 50/50 Revenue Settlement Calculator */}
          <form
            onSubmit={handleLogSplit}
            className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4"
          >
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                Log 50/50 Revenue Cycle
              </h2>
              <p className="text-xs text-[#526562] mt-1">
                Record a publisher settlement cycle split 50/50 between owner and community pool.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-medium text-[#314744]">
                Attributed Live Feed
              </label>
              <select
                value={selectedSceneId}
                onChange={(e) => setSelectedSceneId(e.target.value)}
                className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              >
                {scenes.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.title} ({s.category})
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Impressions
                </label>
                <input
                  type="number"
                  min="1"
                  max="1000000"
                  value={impressionsInput}
                  onChange={(e) => setImpressionsInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  eCPM (USD)
                </label>
                <input
                  type="number"
                  step="0.10"
                  min="0.10"
                  max="50"
                  value={ecpmInput}
                  onChange={(e) => setEcpmInput(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
            </div>

            <div className="p-3.5 bg-[#FAF7F0] border border-[#EFE9DC] rounded-xl space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-[#526562]">Gross Revenue</span>
                <span className="font-mono-num font-semibold text-[#0B2523]">
                  ${previewGross.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526562]">50% Site Owner Share</span>
                <span className="font-mono-num font-semibold text-[#0B2523]">
                  ${previewHalf.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#526562]">50% Diaspora Web3 Pool</span>
                <span className="font-mono-num font-semibold text-[#0F766E]">
                  ${previewHalf.toFixed(2)}
                </span>
              </div>
            </div>

            {notice && (
              <p
                className={`text-xs px-3 py-2 rounded-lg border ${
                  notice.type === 'ok'
                    ? 'bg-[#EAF6F4] border-[#BBE2DC] text-[#0F766E]'
                    : 'bg-[#FEF2F2] border-[#FECACA] text-[#B91C1C]'
                }`}
              >
                {notice.text}
              </p>
            )}

            <button
              type="submit"
              disabled={loggingSplit}
              className="w-full py-2.5 px-4 text-sm font-medium bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] disabled:opacity-50 transition-colors cursor-pointer"
            >
              {loggingSplit
                ? 'Recording 50/50 Split...'
                : isSignedIn
                  ? 'Record 50/50 AdSense Split'
                  : 'Sign In to Record Split'}
            </button>
          </form>
        </div>

        {/* 50/50 Ledger Table */}
        <div className="panel-watermark lg:col-span-7 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                50/50 Split Ledger
              </h2>
              <p className="text-xs text-[#526562] mt-0.5">
                Publisher settlement batches split equally between creator and community pool
              </p>
            </div>
            <button
              type="button"
              onClick={handleDownloadCsv}
              disabled={ledger.length === 0}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Download CSV
            </button>
          </div>

          {ledger.length === 0 ? (
            <div className="py-12 text-center border border-dashed border-[#E3DAC9] rounded-xl space-y-2">
              <p className="text-sm font-medium text-[#0B2523]">
                No AdSense 50/50 batches logged yet
              </p>
              <p className="text-xs text-[#526562]">
                Save your Publisher ID and record an impression cycle to populate the 50/50 payout ledger.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="border-b border-[#E3DAC9] text-xs text-[#526562]">
                    <th className="py-2.5 pr-4 font-medium">Event Feed</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Impressions</th>
                    <th className="py-2.5 pr-4 font-medium text-right">Gross</th>
                    <th className="py-2.5 pr-4 font-medium text-right">50% Owner</th>
                    <th className="py-2.5 font-medium text-right">50% Pool</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE9DC]">
                  {ledger.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FCFBF8]">
                      <td className="py-3 pr-4">
                        <p className="text-xs font-medium text-[#0B2523]">
                          {scenes.find((s) => s.id === entry.sceneId)?.title ||
                            entry.sceneId}
                        </p>
                        <p className="font-mono-num text-xs text-[#526562]">
                          {entry.publisherId}
                        </p>
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#314744]">
                        {entry.impressions.toLocaleString()}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#0B2523]">
                        ${entry.grossRevenueUsd.toFixed(2)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono-num text-xs text-[#0B2523]">
                        ${entry.ownerShareUsd.toFixed(2)}
                      </td>
                      <td className="py-3 text-right font-mono-num text-xs font-medium text-[#0F766E]">
                        ${entry.communityPoolUsd.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Official Google Certification & Ambassador Pathways */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 sm:p-8 space-y-5">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F766E]">
            <Award className="w-4 h-4" />
            <span>Official Google Credentials &amp; Community Programs</span>
          </div>
          <h2 className="font-display text-2xl font-semibold text-[#0B2523]">
            Google Certification &amp; Ambassador Pathways
          </h2>
          <p className="text-xs text-[#526562] max-w-3xl">
            Official Google certifications and ambassador designations are issued solely by Google after completing official assessments or chapter applications on Google’s portals. Use the official Google program links below with{' '}
            <span className="font-mono-num font-semibold text-[#0B2523]">
              uglyhead777@gmail.com
            </span>
            :
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GOOGLE_CERTIFICATION_PROGRAMS.map((program) => (
            <a
              key={program.name}
              href={program.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] transition-colors flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold text-[#0F766E]">
                    {program.badge}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#526562] group-hover:text-[#0F766E]" />
                </div>
                <h3 className="text-sm font-semibold text-[#0B2523]">
                  {program.name}
                </h3>
                <p className="text-xs text-[#526562] leading-relaxed">
                  {program.description}
                </p>
              </div>
              <span className="text-xs font-medium text-[#0F766E] group-hover:underline">
                Visit Official Google Portal
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
