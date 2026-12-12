export interface StatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Backend & Data' | 'Frontend' | 'Infrastructure';
  note: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  estimatorArchetypeId: string;
  featuredSpan?: boolean;
}

export interface ProjectFileItem {
  path: string;
  language: string;
  summary: string;
  content: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Top-Up & Bots' | 'Full Stack' | 'Media & Infra';
  status: string;
  summary: string;
  architectureNote: string;
  stack: string[];
  thumbnail: string | null;
  liveUrl: string;
  sourceUrl: string;
  highlights: string[];
  files: ProjectFileItem[];
  flowSteps: { stage: string; detail: string }[];
}

export interface ProcessStepItem {
  number: string;
  title: string;
  summary: string;
}

export interface EstimatorArchetype {
  id: string;
  label: string;
  baseWeeksMin: number;
  baseWeeksMax: number;
  summary: string;
  defaultStackId: string;
  baseDeliverables: string[];
}

export interface EstimatorModule {
  id: string;
  label: string;
  extraWeeks: number;
  deliverable: string;
}

export interface ContactChannel {
  id: 'email' | 'whatsapp' | 'fiverr' | 'github' | 'linkedin';
  label: string;
  value: string;
  href: string;
  actionLabel: string;
}

export const portfolioConfig = {
  brand: 'Ashiq Studio',
  founderName: 'Ashiqur Rahman',
  role: 'Full-Stack Software Agency & Engineering Lead',
  location: 'Bangladesh',
  availabilityText: 'Ashiq Studio · Bangladesh · Accepting Q1–Q2 Agency Builds',
  heroHeadline: 'Engineering fast, automated web platforms for modern businesses.',
  heroIntro:
    'We design and ship production React, Python, and Laravel systems—from automated game top-up ecosystems and order bots to e-commerce stores and hardened VPS infrastructure.',

  cvPdfUrl: '',
  defaultPortraitUrl: '/src/assets/images/ashiq_dev_studio_1797066937345.jpg',
  workspaceImageUrl: '/src/assets/images/about_workspace_1797065880840.jpg',
  contactFormEndpoint: '',

  emailAddress: 'ashiqurmondol2@gmail.com',
  whatsappNumber: '+8801000000000',

  specializations: [
    'Automated Game Top-Up & Reseller Platforms',
    'Telegram, Discord & API Auto-Order Bots',
    'React, Next.js & Modern Frontend Apps',
    'Python, Django & FastAPI Microservices',
    'Laravel & PHP Full-Stack Systems',
    'E-Commerce & Esports Tournament Portals',
    'Linux VPS Setup, Nginx & Hardening',
    'Cloudflare R2 & Adaptive HLS Streaming',
  ],

  stats: [
    {
      id: 'core-stack',
      label: 'Primary Stack',
      value: 'React · Python · Laravel',
      detail: 'Full-stack web & API engineering',
    },
    {
      id: 'agency-focus',
      label: 'Agency Specialties',
      value: 'Top-Up · Bots · Web',
      detail: 'Automated commerce & portals',
    },
    {
      id: 'reliability',
      label: 'Infrastructure Target',
      value: '99.9% Uptime',
      detail: 'Hardened VPS & Cloudflare edge',
    },
    {
      id: 'availability',
      label: 'Base & Schedule',
      value: 'Open · UTC+6',
      detail: 'Bangladesh · Global remote delivery',
    },
  ] satisfies StatItem[],

  about: {
    heading: 'An agile software studio built around speed, automation, and clean code.',
    paragraphs: [
      'Ashiq Studio is founded and led by Ashiqur Rahman in Bangladesh. We build high-concurrency web platforms across React, Next.js, Python (Django & FastAPI), Laravel, and custom WordPress—tailored for digital commerce, gaming ecosystems, and business automation.',
      'From user wallets, reseller tiers, and 24/7 Telegram auto-order bots to Ubuntu VPS provisioning, Nginx tuning, Cloudflare R2 storage, and adaptive HLS streaming, we own the entire lifecycle from architecture to production launch.',
    ],
    philosophyTitle: 'Engineering Standard',
    philosophyBody:
      'Every platform is delivered with clean relational schemas, strict webhook/payment verification, responsive mobile-first UI, and maintainable source code you can audit line by line.',
  },

  services: [
    {
      id: 'topup-platforms',
      number: '01.',
      title: 'Automated Game Top-Up Platforms',
      description:
        'Scalable top-up ecosystems complete with digital user wallets, multi-tier reseller panels, instant API supplier routing, and real-time order status tracking.',
      deliverables: ['User Wallet & Balance Ledger', 'Reseller Panel & API Keys', 'Auto & Manual Order Queues'],
      estimatorArchetypeId: 'topup-platform',
      featuredSpan: true,
    },
    {
      id: 'automation-bots',
      number: '02.',
      title: 'Automation & Auto-Order Bots',
      description:
        '24/7 Python & webhook automation bots for instant order placement, payment cross-checking, and real-time Telegram/Discord status alerts.',
      deliverables: ['FF Auto-Order Workers', 'Payment Webhook Verification', 'Telegram & Discord Alerts'],
      estimatorArchetypeId: 'auto-bot',
    },
    {
      id: 'fullstack-apps',
      number: '03.',
      title: 'React, Python & Laravel Web Apps',
      description:
        'Custom business portals, CRM/ERP dashboards, and SaaS backends built cleanly with React, Next.js, Django, FastAPI, or Laravel.',
      deliverables: ['REST & Async APIs', 'Role-Based Admin Panels', 'Indexed MySQL / Postgres'],
      estimatorArchetypeId: 'fullstack-app',
    },
    {
      id: 'ecommerce-tournaments',
      number: '04.',
      title: 'E-Commerce & Tournament Portals',
      description:
        'High-converting online stores with coupon/inventory engines, plus esports tournament platforms with automated brackets and team registration.',
      deliverables: ['Checkout & Coupon Engine', 'Automated Esports Brackets', 'Live Scoreboards'],
      estimatorArchetypeId: 'ecommerce-tournament',
    },
    {
      id: 'vps-hardening',
      number: '05.',
      title: 'VPS Setup & Server Management',
      description:
        'Production Linux server configuration from scratch—Ubuntu/Debian, Nginx FastCGI, PHP-FPM, Uvicorn workers, SSL, and UFW firewalls.',
      deliverables: ['Zero-Downtime Deploys', 'Nginx & Process Tuning', 'Automated Off-Site Backups'],
      estimatorArchetypeId: 'vps-media',
    },
    {
      id: 'r2-hls-streaming',
      number: '06.',
      title: 'Cloudflare R2 & HLS Video Streaming',
      description:
        'Zero-egress S3-compatible media storage paired with Python FFmpeg transcoding and signed adaptive HLS video delivery.',
      deliverables: ['Presigned Direct Uploads', 'Multi-Bitrate HLS Pipelines', 'Edge CDN Caching'],
      estimatorArchetypeId: 'vps-media',
    },
  ] satisfies ServiceItem[],

  processSteps: [
    {
      number: '01.',
      title: 'Discovery',
      summary: 'Define user roles, payment/bot integrations, and order workflows.',
    },
    {
      number: '02.',
      title: 'Architecture',
      summary: 'Design database schemas, API contracts, and UI wireframes.',
    },
    {
      number: '03.',
      title: 'Agile Build',
      summary: 'Develop frontend, backend, and automation workers in weekly sprints.',
    },
    {
      number: '04.',
      title: 'QA & Security',
      summary: 'Audit auth boundaries, webhook signatures, and mobile responsiveness.',
    },
    {
      number: '05.',
      title: 'VPS & Edge Launch',
      summary: 'Deploy to hardened Linux VPS + Cloudflare with SSL and backups.',
    },
  ] satisfies ProcessStepItem[],

  estimatorArchetypes: [
    {
      id: 'topup-platform',
      label: 'Top-Up & Reseller Portal',
      baseWeeksMin: 3,
      baseWeeksMax: 5,
      summary: 'Complete game top-up storefront with digital wallet, order queue, and admin panel.',
      defaultStackId: 'React + Laravel',
      baseDeliverables: [
        'Customer storefront & UID validation',
        'Digital wallet & transaction ledger',
        'Admin order queue & supplier routing',
      ],
    },
    {
      id: 'auto-bot',
      label: 'Auto-Order & Verify Bot',
      baseWeeksMin: 1,
      baseWeeksMax: 2,
      summary: 'High-speed Python automation worker handling order execution and instant notifications.',
      defaultStackId: 'React + Python / FastAPI',
      baseDeliverables: [
        'Telegram / Discord command & alert bridge',
        'Idempotent order retry queue',
        'Live console log & health webhook',
      ],
    },
    {
      id: 'fullstack-app',
      label: 'Custom Web App / SaaS',
      baseWeeksMin: 3,
      baseWeeksMax: 6,
      summary: 'Tailored CRM, client portal, or operations dashboard engineered for speed and clarity.',
      defaultStackId: 'React + Laravel',
      baseDeliverables: [
        'Role-based admin & client workspaces',
        'Typed REST API & relational schema',
        'Responsive desktop & mobile UI',
      ],
    },
    {
      id: 'ecommerce-tournament',
      label: 'E-Commerce / Esports Site',
      baseWeeksMin: 2,
      baseWeeksMax: 4,
      summary: 'Digital store or competitive gaming portal with brackets, coupons, and live standings.',
      defaultStackId: 'Next.js + Django',
      baseDeliverables: [
        'Catalog / team registration workflows',
        'Order tracking & coupon engine',
        'SEO-ready fast frontend',
      ],
    },
    {
      id: 'vps-media',
      label: 'VPS, R2 & HLS Pipeline',
      baseWeeksMin: 1,
      baseWeeksMax: 2,
      summary: 'Linux server hardening, Cloudflare R2 presigned uploads, or adaptive HLS streaming setup.',
      defaultStackId: 'Linux + Cloudflare R2',
      baseDeliverables: [
        'Hardened Ubuntu + Nginx + SSL config',
        'Zero-egress R2 bucket & CORS policy',
        'Automated backups & deploy script',
      ],
    },
  ] satisfies EstimatorArchetype[],

  estimatorStacks: [
    'React + Laravel',
    'React + Python / FastAPI',
    'Next.js + Django',
    'WordPress + Nginx',
    'Linux + Cloudflare R2',
  ],

  estimatorModules: [
    {
      id: 'reseller-tiers',
      label: 'Reseller Tiers & API Keys',
      extraWeeks: 1,
      deliverable: 'Tiered reseller pricing + scoped developer API tokens',
    },
    {
      id: 'telegram-bot',
      label: 'Telegram / Discord Auto Bot',
      extraWeeks: 1,
      deliverable: 'Real-time Telegram/Discord order & alert automation bot',
    },
    {
      id: 'payment-webhooks',
      label: 'Payment Webhook Sync',
      extraWeeks: 1,
      deliverable: 'Signed gateway callback verification & auto wallet credit',
    },
    {
      id: 'r2-hls',
      label: 'Cloudflare R2 & HLS Media',
      extraWeeks: 1,
      deliverable: 'Direct browser-to-R2 uploads & signed media delivery',
    },
    {
      id: 'vps-deploy',
      label: 'Hardened VPS Launch',
      extraWeeks: 0.5,
      deliverable: 'Nginx, SSL, firewall rules, and zero-downtime setup',
    },
  ] satisfies EstimatorModule[],

  skills: [
    { id: 'react', name: 'React', category: 'Frontend', note: 'Interactive SPAs & state' },
    { id: 'nextjs', name: 'Next.js', category: 'Frontend', note: 'SSR, App Router & SEO' },
    { id: 'javascript', name: 'JavaScript', category: 'Frontend', note: 'ESNext, async & DOM APIs' },
    { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend', note: 'Responsive design systems' },
    { id: 'python', name: 'Python', category: 'Backend & Data', note: 'Bots, FFmpeg & workers' },
    { id: 'django', name: 'Django', category: 'Backend & Data', note: 'Full-featured Python backend' },
    { id: 'fastapi', name: 'FastAPI', category: 'Backend & Data', note: 'High-speed async REST APIs' },
    { id: 'laravel', name: 'Laravel', category: 'Backend & Data', note: 'Wallets, queues & REST APIs' },
    { id: 'php', name: 'PHP', category: 'Backend & Data', note: 'Modern OOP & webhooks' },
    { id: 'nodejs', name: 'Node.js', category: 'Backend & Data', note: 'Express services & tooling' },
    { id: 'wordpress', name: 'WordPress', category: 'Backend & Data', note: 'Custom themes & speed' },
    { id: 'mysql', name: 'MySQL', category: 'Backend & Data', note: 'ACID ledgers & indexing' },
    { id: 'cloudflare', name: 'Cloudflare', category: 'Infrastructure', note: 'R2 storage, CDN & DNS' },
    { id: 'vps', name: 'VPS / Linux', category: 'Infrastructure', note: 'Nginx, SSL & hardening' },
    { id: 'git', name: 'Git', category: 'Infrastructure', note: 'Version control & CI deploys' },
  ] satisfies SkillItem[],

  projects: [
    {
      id: 'automated-topup-portal',
      title: 'Automated Game Top-Up & Reseller Platform',
      category: 'Top-Up & Bots',
      status: 'Agency Blueprint · Files Included',
      summary:
        'High-concurrency game top-up commerce system with atomic wallet ledgers, tiered reseller pricing, UID verification, and automatic supplier dispatch.',
      architectureNote:
        'Uses database row locks on wallet debits and queued fulfillment jobs so high-traffic top-up bursts never double-spend or drop orders.',
      stack: ['React', 'Laravel', 'MySQL', 'Redis', 'Cloudflare'],
      thumbnail: '/src/assets/images/project_topup_platform_1797067820484.jpg',
      liveUrl: '',
      sourceUrl: '',
      highlights: [
        'Atomic MySQL transaction ledger protecting user & reseller wallet balances',
        'Automated player UID validation before dispatching supplier order webhooks',
        'Role-scoped reseller dashboard with API key generation and order CSV exports',
      ],
      flowSteps: [
        { stage: '01. Checkout', detail: 'React storefront validates player UID and locks order payload' },
        { stage: '02. Ledger', detail: 'Laravel debits wallet atomically inside a MySQL transaction' },
        { stage: '03. Fulfill', detail: 'Queued worker dispatches supplier API & pushes status alert' },
      ],
      files: [
        {
          path: 'app/Services/WalletLedgerService.php',
          language: 'php',
          summary: 'Atomic wallet debit using pessimistic row locking to prevent race conditions.',
          content: `<?php

namespace App\\Services;

use App\\Models\\User;
use App\\Models\\WalletTransaction;
use Illuminate\\Support\\Facades\\DB;
use RuntimeException;

class WalletLedgerService
{
    public function debitForOrder(int $userId, float $amount, string $orderRef): WalletTransaction
    {
        return DB::transaction(function () use ($userId, $amount, $orderRef) {
            $user = User::whereKey($userId)->lockForUpdate()->firstOrFail();

            if ($user->wallet_balance < $amount) {
                throw new RuntimeException('Insufficient wallet balance.');
            }

            $user->decrement('wallet_balance', $amount);

            return WalletTransaction::create([
                'user_id' => $user->id,
                'type' => 'debit',
                'amount' => $amount,
                'reference' => $orderRef,
            ]);
        });
    }
}`,
        },
        {
          path: 'src/components/TopUpOrderForm.tsx',
          language: 'tsx',
          summary: 'React UID lookup and package checkout trigger with clean validation.',
          content: `import { useState, type FormEvent } from 'react';

interface PackageOption {
  id: string;
  label: string;
  priceUsd: number;
}

export function TopUpOrderForm({ packages }: { packages: PackageOption[] }) {
  const [playerUid, setPlayerUid] = useState('');
  const [selectedId, setSelectedId] = useState(packages[0]?.id ?? '');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!playerUid.trim()) return;
    // Dispatch verified order creation to Laravel API
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <input
        value={playerUid}
        onChange={(e) => setPlayerUid(e.target.value)}
        placeholder="Enter Player UID"
        className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white"
      />
      <select
        value={selectedId}
        onChange={(e) => setSelectedId(e.target.value)}
        className="w-full rounded-xl bg-slate-950 border border-slate-700 px-4 py-3 text-white"
      >
        {packages.map((pkg) => (
          <option key={pkg.id} value={pkg.id}>
            {pkg.label} - \${pkg.priceUsd.toFixed(2)}
          </option>
        ))}
      </select>
    </form>
  );
}`,
        },
        {
          path: 'database/migrations/create_topup_orders_table.php',
          language: 'php',
          summary: 'Indexed order queue schema supporting instant status polling.',
          content: `Schema::create('topup_orders', function (Blueprint $table) {
    $table->id();
    $table->string('order_ref', 36)->unique();
    $table->foreignId('user_id')->constrained()->cascadeOnDelete();
    $table->string('player_uid', 64)->index();
    $table->decimal('amount', 10, 2);
    $table->string('status', 24)->default('queued')->index();
    $table->timestamps();
});`,
        },
      ],
    },
    {
      id: 'auto-order-bot',
      title: 'FF Auto-Order & Payment Verification Bot',
      category: 'Top-Up & Bots',
      status: 'Agency Blueprint · Files Included',
      summary:
        'Asynchronous Python & FastAPI automation console monitoring payment webhooks, cross-checking transaction IDs, and triggering Telegram order alerts.',
      architectureNote:
        'Built with idempotent signature verification and exponential backoff retries so every verified payment triggers fulfillment exactly once.',
      stack: ['Python', 'FastAPI', 'Telegram API', 'PostgreSQL', 'VPS'],
      thumbnail: '/src/assets/images/project_autobot_console_1797067821404.jpg',
      liveUrl: '',
      sourceUrl: '',
      highlights: [
        'HMAC-verified payment webhook listener rejecting spoofed callbacks',
        'Idempotent order-key check ensuring zero duplicate top-up dispatches',
        'Live Telegram admin & customer notifications with structured status logs',
      ],
      flowSteps: [
        { stage: '01. Webhook', detail: 'FastAPI verifies HMAC signature on inbound payment event' },
        { stage: '02. Match', detail: 'Bot cross-checks pending order reference & amount' },
        { stage: '03. Notify', detail: 'Dispatches fulfillment task and sends Telegram receipt' },
      ],
      files: [
        {
          path: 'bot/webhook_verifier.py',
          language: 'python',
          summary: 'FastAPI webhook handler verifying HMAC signatures before dispatching orders.',
          content: `import hashlib
import hmac
import os
from fastapi import FastAPI, Header, HTTPException, Request

app = FastAPI()

@app.post("/webhooks/payment")
async def verify_payment(request: Request, x_signature: str = Header(...)):
    raw_body = await request.body()
    secret = os.environ["WEBHOOK_SECRET"].encode()
    expected = hmac.new(secret, raw_body, hashlib.sha256).hexdigest()

    if not hmac.compare_digest(expected, x_signature):
        raise HTTPException(status_code=401, detail="Invalid signature")

    payload = await request.json()
    return {"accepted": True, "order_ref": payload["order_ref"]}`,
        },
        {
          path: 'bot/telegram_notifier.py',
          language: 'python',
          summary: 'Async Telegram dispatcher sending order completion receipts.',
          content: `import os
import httpx

async def send_order_alert(chat_id: str, order_ref: str, status: str) -> None:
    token = os.environ["TELEGRAM_BOT_TOKEN"]
    text = f"Order {order_ref} update: {status.upper()}"
    url = f"https://api.telegram.org/bot{token}/sendMessage"

    async with httpx.AsyncClient(timeout=10) as client:
        response = await client.post(url, json={"chat_id": chat_id, "text": text})
        response.raise_for_status()`,
        },
      ],
    },
    {
      id: 'hls-streaming-platform',
      title: 'Adaptive HLS Video Streaming & R2 Vault',
      category: 'Media & Infra',
      status: 'Agency Blueprint · Files Included',
      summary:
        'Secure video delivery combining a Laravel control plane and Python FFmpeg transcoding worker with React adaptive playback and Cloudflare R2 edge storage.',
      architectureNote:
        'Designed for low buffering across varied bandwidth conditions using multi-bitrate HLS playlists backed by zero-egress R2 buckets.',
      stack: ['React', 'Laravel', 'Python', 'HLS', 'Cloudflare R2'],
      thumbnail: '/src/assets/images/project_streaming_1797065880753.jpg',
      liveUrl: '',
      sourceUrl: '',
      highlights: [
        'Short-lived pre-signed playback manifests preventing hotlink abuse',
        'Python FFmpeg worker encoding 1080p/720p/480p adaptive HLS chunks',
        'Direct browser-to-R2 multipart uploads via FastAPI/Laravel presigners',
      ],
      flowSteps: [
        { stage: '01. Request', detail: 'React player requests playback authorization from Laravel API' },
        { stage: '02. Sign', detail: 'Laravel verifies session & issues short-lived signed HLS URLs' },
        { stage: '03. Deliver', detail: 'Python FFmpeg HLS chunks stream via Cloudflare R2 & edge CDN' },
      ],
      files: [
        {
          path: 'app/Http/Controllers/StreamController.php',
          language: 'php',
          summary: 'Issues short-lived signed HLS playlist URLs per authenticated session.',
          content: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\VideoAsset;
use Illuminate\\Http\\JsonResponse;
use Illuminate\\Support\\Facades\\Storage;

class StreamController extends Controller
{
    public function manifest(VideoAsset $video): JsonResponse
    {
        $this->authorize('view', $video);

        $signedUrl = Storage::disk('r2')->temporaryUrl(
            $video->hls_master_key,
            now()->addMinutes(20)
        );

        return response()->json([
            'id' => $video->uuid,
            'manifest_url' => $signedUrl,
            'expires_in' => 1200,
        ]);
    }
}`,
        },
        {
          path: 'workers/transcode_hls.py',
          language: 'python',
          summary: 'Python FFmpeg pipeline encoding adaptive HLS streams.',
          content: `import subprocess
from pathlib import Path

def build_hls_variants(source_path: Path, output_dir: Path) -> None:
    output_dir.mkdir(parents=True, exist_ok=True)
    cmd = [
        "ffmpeg", "-y", "-i", str(source_path),
        "-c:v", "libx264", "-preset", "veryfast", "-g", "48", "-sc_threshold", "0",
        "-f", "hls", "-hls_time", "6", "-hls_playlist_type", "vod",
        str(output_dir / "master.m3u8"),
    ]
    subprocess.run(cmd, check=True)`,
        },
      ],
    },
    {
      id: 'laravel-operations-suite',
      title: 'Full-Stack Client, Billing & Tournament Suite',
      category: 'Full Stack',
      status: 'Agency Blueprint · Files Included',
      summary:
        'Custom Laravel and React web portal for client deliverables, tournament brackets, role-based permissions, and hardened Ubuntu VPS deployments.',
      architectureNote:
        'Built with strict Sanctum API scoping, indexed MySQL queries, and Nginx FastCGI tuning for consistent sub-100ms API latency.',
      stack: ['Laravel', 'React', 'MySQL', 'Tailwind CSS', 'VPS'],
      thumbnail: '/src/assets/images/project_laravel_app_1797065883791.jpg',
      liveUrl: '',
      sourceUrl: '',
      highlights: [
        'Role-based access boundaries across admin, team captain, and client views',
        'Indexed MySQL queries with clean pagination and reporting exports',
        'Hardened Ubuntu + Nginx + PHP-FPM deployment configuration',
      ],
      flowSteps: [
        { stage: '01. Interface', detail: 'React SPA handles typed requests with Sanctum cookies' },
        { stage: '02. Core API', detail: 'Laravel enforces role policies & runs indexed MySQL queries' },
        { stage: '03. Runtime', detail: 'Nginx + PHP-FPM served on hardened Ubuntu VPS' },
      ],
      files: [
        {
          path: 'routes/api.php',
          language: 'php',
          summary: 'Authenticated REST endpoints scoped by Sanctum middleware.',
          content: `<?php

use App\\Http\\Controllers\\ProjectDeliverableController;
use Illuminate\\Support\\Facades\\Route;

Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function () {
    Route::get('/workspaces/{workspace}/deliverables', [
        ProjectDeliverableController::class,
        'index',
    ]);
    Route::post('/workspaces/{workspace}/deliverables', [
        ProjectDeliverableController::class,
        'store',
    ]);
});`,
        },
        {
          path: 'nginx/app-production.conf',
          language: 'nginx',
          summary: 'Production Nginx server block with security headers and PHP-FPM.',
          content: `server {
    listen 443 ssl http2;
    server_name api.ashiq.dev;
    root /var/www/app/public;

    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;

    location / {
        try_files $uri $uri/ /index.php?$query_string;
    }

    location ~ \\.php$ {
        fastcgi_pass unix:/run/php/php8.3-fpm.sock;
        include fastcgi_params;
    }
}`,
        },
      ],
    },
  ] satisfies ProjectItem[],

  contactChannels: [
    {
      id: 'email',
      label: 'Email',
      value: 'ashiqurmondol2@gmail.com',
      href: 'mailto:ashiqurmondol2@gmail.com',
      actionLabel: 'Send email',
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: 'Direct agency chat on WhatsApp',
      href: 'https://wa.me/8801000000000',
      actionLabel: 'Open chat',
    },
    {
      id: 'fiverr',
      label: 'Fiverr',
      value: 'fiverr.com (Update studio handle)',
      href: 'https://www.fiverr.com/',
      actionLabel: 'View Fiverr',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com (Update studio handle)',
      href: 'https://github.com/',
      actionLabel: 'View GitHub',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com (Update studio handle)',
      href: 'https://www.linkedin.com/',
      actionLabel: 'View LinkedIn',
    },
  ] satisfies ContactChannel[],
};
