'use client';

import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  ExternalLink,
  Layers3,
  Mail,
  MapPin,
  Monitor,
  Phone,
  Play,
  Smartphone,
  Sparkles,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import type { CSSProperties, FormEvent, ReactNode } from 'react';
import type { WebsiteThemePreviewData } from '@/infrastructure/api/website-cms.api';

type Entry = {
  id?: string;
  name: unknown;
  content?: Record<string, unknown>;
  slug: string;
};
type Section = {
  id?: string;
  sectionKey?: string;
  key?: string;
  type?: string;
  content?: Record<string, unknown>;
  sortOrder?: number;
};

const navy = '#102c60';
const blue = '#0759e8';
const projectFallbacks = [
  {
    name: 'Shaivik AI Platform',
    slug: 'shaivik-ai-platform',
    category: 'Multi-Tenant AI SaaS Platform',
    description:
      'Built a multi-tenant AI SaaS platform with workspace isolation, RAG knowledge search, and streaming AI conversations.',
    capabilities: [
      'Multi-tenant SaaS architecture',
      'AI agents',
      'Knowledge / RAG',
      'Embeddable chat',
      'Workspace management',
    ],
    tech: ['Node.js', 'Next.js', 'React', 'PostgreSQL'],
    image: '/theme-assets/project-shaivik-ai.png',
  },
  {
    name: 'HungryFood',
    slug: 'hungryfood',
    category: 'Food Delivery Platform',
    description:
      'Built an end-to-end food ordering, kitchen dispatch, and real-time delivery platform for multi-branch restaurants.',
    capabilities: [
      'Customer mobile ordering',
      'Vendor & kitchen dispatch',
      'Live order tracking',
    ],
    tech: ['PHP', 'Laravel', 'Flutter', 'React', 'MySQL'],
    image: '/theme-assets/project-hungryfood.png',
  },
  {
    name: 'Multivendor',
    slug: 'multivendor',
    category: 'Multivendor E-Commerce Platform',
    description:
      'Engineered a scalable commerce marketplace connecting independent sellers, product catalogs, and mobile checkout.',
    capabilities: [
      'Vendor onboarding & storefronts',
      'Catalog & inventory management',
      'Unified mobile & web checkout',
    ],
    tech: ['PHP', 'Laravel', 'Flutter', 'MySQL'],
    image: '/theme-assets/project-multivendor.png',
  },
  {
    name: 'Aurora',
    slug: 'aurora',
    category: 'Mobile Financial Product',
    description:
      'Designed and built a mobile-first financial product experience focused on clarity, security, and fast onboarding.',
    capabilities: ['Mobile onboarding', 'Portfolio visibility', 'Secure APIs'],
    tech: ['React Native', 'TypeScript', 'Cloud APIs'],
    image: '/theme-assets/project-aurora.png',
  },
  {
    name: 'Nexus',
    slug: 'nexus',
    category: 'Enterprise Knowledge Graph',
    description:
      'Created an intelligent knowledge graph and vector search workspace for fast enterprise information retrieval.',
    capabilities: ['Semantic vector search', 'Document indexing', 'AI assistants'],
    tech: ['Vector Search', 'AI Agents', 'TypeScript'],
    image: '/theme-assets/project-nexus.png',
  },
  {
    name: 'Pulse',
    slug: 'pulse',
    category: 'Real-Time Monitoring Platform',
    description:
      'Built a real-time analytics and service health monitoring product with clear alerting and operational visibility.',
    capabilities: ['Live telemetry', 'Incident alerting', 'Operational dashboards'],
    tech: ['React', 'Streaming APIs', 'Cloud'],
    image: '/theme-assets/project-pulse.png',
  },
];
const deliverableFallbacks = [
  {
    title: 'Mobile Apps',
    description: 'Native-feel iOS and Android applications built for reliability and speed.',
    icon: Smartphone,
  },
  {
    title: 'SaaS Platforms',
    description: 'Multi-tenant web products with workspace isolation, billing, and role-based access.',
    icon: Layers3,
  },
  {
    title: 'AI Products',
    description: 'Production AI agents, RAG knowledge search, and streaming assistants.',
    icon: Sparkles,
  },
  {
    title: 'E-Commerce',
    description: 'High-conversion storefronts, marketplaces, and custom checkout systems.',
    icon: Monitor,
  },
  {
    title: 'Enterprise Systems',
    description: 'Secure internal platforms, APIs, and workflow automation built to scale.',
    icon: Braces,
  },
];
const engineeringProofItems = [
  {
    title: 'Engineering Ownership',
    description:
      'Experienced engineers remain responsible for architecture, implementation, and production quality.',
  },
  {
    title: 'Unified Product Delivery',
    description:
      'Mobile, web, backend, cloud, and AI delivered without fragmented vendor handoffs.',
  },
  {
    title: 'Production-Ready Architecture',
    description:
      'Security, scalability, maintainability, and observability considered from the beginning.',
  },
  {
    title: 'Transparent Execution',
    description:
      'Clear milestones, staging releases, direct communication, and post-launch support.',
  },
];
const whyShaivikItems = [
  {
    title: 'Direct Engineering Communication',
    description:
      'Work directly with the people responsible for building your product, reducing communication layers and unnecessary handoffs.',
  },
  {
    title: 'Product Thinking, Not Just Development',
    description:
      'Technical decisions are made around business goals, user experience, maintainability, and long-term product growth.',
  },
  {
    title: 'One Team From Idea to Production',
    description:
      'Strategy, design, mobile, web, backend, AI, cloud, deployment, and support stay coordinated throughout delivery.',
  },
  {
    title: 'Long-Term Product Partnership',
    description:
      'Support continues beyond launch through monitoring, improvements, scaling, and ongoing product evolution.',
  },
];
const serviceFallbacks = [
  {
    title: 'Mobile Product Engineering',
    description:
      'iOS and Android applications engineered for smooth performance, offline resilience, and long-term maintainability.',
  },
  {
    title: 'Modern Web Platforms',
    description:
      'Fast, accessible web applications and SaaS dashboards built with modern TypeScript and React architectures.',
  },
  {
    title: 'Enterprise AI & Intelligent Systems',
    description:
      'Practical AI agents, RAG knowledge search, and automated workflows integrated safely into business operations.',
  },
  {
    title: 'Cloud Infrastructure & DevOps',
    description:
      'Secure deployments, CI/CD pipelines, monitoring, and scalable cloud foundations built for production reliability.',
  },
  {
    title: 'UI/UX & Product Experience Design',
    description:
      'Clear user journeys, design systems, and responsive interfaces crafted around real customer workflows.',
  },
];
const solutionFallbacks = [
  {
    title: 'Digital commerce',
    description:
      'Connected storefront, catalog, and ordering experiences for modern commerce.',
  },
  {
    title: 'Customer experiences',
    description:
      'Mobile-first products that help customers discover, decide, and stay connected.',
  },
  {
    title: 'AI-powered operations',
    description:
      'Business agents and workflow tools that bring useful AI into daily work.',
  },
];

function valueText(value: unknown): string {
  if (typeof value === 'string' || typeof value === 'number')
    return String(value);
  if (Array.isArray(value))
    return value.map(valueText).filter(Boolean).join(' · ');
  return '';
}
function allText(value: unknown): string[] {
  if (typeof value === 'string' || typeof value === 'number')
    return [String(value)];
  if (Array.isArray(value)) return value.flatMap(allText);
  if (value && typeof value === 'object')
    return Object.entries(value as Record<string, unknown>)
      .filter(([key]) => !/image|url|href|src|logo/i.test(key))
      .flatMap(([, item]) => allText(item));
  return [];
}
function imageValue(value: unknown): string | undefined {
  if (typeof value === 'string' && /^(https?:\/\/|\/)/i.test(value))
    return value;
  if (Array.isArray(value)) return value.map(imageValue).find(Boolean);
  if (!value || typeof value !== 'object') return undefined;
  for (const [key, child] of Object.entries(value as Record<string, unknown>)) {
    if (/image|photo|thumbnail|cover/i.test(key)) {
      const found = imageValue(child);
      if (found) return found;
    }
  }
  return undefined;
}
function collection(
  data: WebsiteThemePreviewData,
  ...names: string[]
): Entry[] {
  const wanted = names.map((name) => name.toLowerCase().replace(/_/g, '-'));
  const key = Object.keys(data.collections || {}).find((item) =>
    wanted.includes(item.toLowerCase().replace(/_/g, '-')),
  );
  return key ? data.collections?.[key] || [] : [];
}
function entryDescription(entry: Entry): string {
  const content = entry.content || {};
  const direct =
    content.description ||
    content.shortDescription ||
    content.summary ||
    content.subtitle ||
    content.tagline;
  if (direct) return valueText(direct);
  const filtered = Object.entries(content)
    .filter(
      ([key]) =>
        !/image|url|href|src|logo|slug|name|tech|stack|icon|color/i.test(key),
    )
    .flatMap(([, item]) => allText(item));
  return filtered.join(' ').slice(0, 180);
}
function parseTechList(content: Record<string, unknown>, fallback: string[] = []): string[] {
  const raw = content.techStack ?? content.technologies ?? content.stack;
  if (Array.isArray(raw)) {
    const items = raw.map(valueText).map((s) => s.trim()).filter(Boolean);
    if (items.length) return items;
  }
  if (typeof raw === 'string' && raw.trim()) {
    const items = raw
      .split(/\r?\n|,|·/)
      .map((s) => s.trim())
      .filter(Boolean);
    if (items.length) return items;
  }
  return fallback;
}
function parseTitleDescList(
  raw: unknown,
  fallback: Array<{ title: string; description: string }>,
): Array<{ title: string; description: string }> {
  if (typeof raw !== 'string' || !raw.trim()) return fallback;
  const parsed = raw
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [title, ...rest] = line.split('|');
      return {
        title: (title || '').trim(),
        description: rest.join('|').trim(),
      };
    })
    .filter((item) => item.title);
  return parsed.length ? parsed : fallback;
}
function conciseCompanySummary(description?: string | null): string {
  const raw = (description || '').replace(/\s+/g, ' ').trim();
  const positioned =
    'Shaivik Technologies is a product engineering company building scalable mobile applications, web platforms, SaaS products, and AI-powered systems for modern businesses.';
  if (!raw || /digital marketing|shaivik technologies/i.test(raw)) {
    return positioned;
  }
  if (raw.length <= 210) return raw;
  const sentences = raw.match(/[^.!?]+[.!?]+/g);
  if (sentences?.length) {
    let out = '';
    for (const sentence of sentences) {
      const candidate = out ? `${out} ${sentence.trim()}` : sentence.trim();
      if (candidate.length > 210 && out) break;
      out = candidate;
    }
    if (out) return out;
  }
  return raw;
}
function routeHref(_websiteId: string | undefined, route = ''): string {
  const clean = route.trim().replace(/^\/+|\/+$/g, '');
  return clean ? `/${clean}` : '/';
}

function StudioHeader({
  data,
  currentRoute,
  onContact,
}: {
  data: WebsiteThemePreviewData;
  currentRoute: string;
  onContact: () => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const fallback = [
    { label: 'Home', href: '' },
    { label: 'Work', href: 'work' },
    { label: 'Services', href: 'services' },
    { label: 'Solutions', href: 'solutions' },
    { label: 'About', href: 'about' },
    { label: 'Contact', href: 'contact' },
  ];
  const rawLinks = (
    data.navigation?.length
      ? data.navigation.map((item) => ({
          label: valueText(item.label),
          href: item.href,
        }))
      : fallback
  ).filter((item) => !/career/i.test(`${item.label} ${item.href}`));
  const hasHome = rawLinks.some(
    (item) =>
      item.label.trim().toLowerCase() === 'home' ||
      item.href.trim() === '' ||
      item.href.trim() === '/',
  );
  const hasContact = rawLinks.some(
    (item) =>
      item.label.trim().toLowerCase() === 'contact' ||
      item.href.replace(/^\/?(?:page=)?/, '').toLowerCase() === 'contact',
  );
  const links = [
    ...(hasHome ? [] : [{ label: 'Home', href: '' }]),
    ...rawLinks,
    ...(hasContact ? [] : [{ label: 'Contact', href: 'contact' }]),
  ];
  return (
    <header className="relative z-30 border-b border-slate-200/80 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-md">
      <div className="mx-auto flex h-[64px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[68px] sm:gap-5 sm:px-5 md:px-10 lg:h-[82px] lg:px-12">
        <a
          href={routeHref(data.website.id)}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="Shaivik Technologies home"
        >
          <Image
            src="/theme-assets/shaivik-emblem.png"
            width={48}
            height={48}
            alt=""
            unoptimized
            className="h-9 w-9 object-contain sm:h-10 sm:w-10"
          />
          <span className="hidden text-[17px] font-bold leading-[1.05] tracking-[-.04em] text-[#101522] min-[380px]:block">
            Shaivik
            <br />
            Technologies
          </span>
        </a>
        <nav className="ml-auto hidden items-center gap-7 text-[14px] font-semibold text-[#101522] lg:flex xl:gap-10">
          {links.map((link, index) => {
            const href =
              link.href.startsWith('http') || link.href.startsWith('#')
                ? link.href
                : routeHref(
                    data.website.id,
                    link.href.replace(/^\/?(?:page=)?/, ''),
                  );
            return (
              <a
                key={`${link.href}-${index}`}
                href={href}
                className="transition-colors hover:text-[var(--studio-primary)]"
              >
                {link.label}
              </a>
            );
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <a
            href={routeHref(data.website.id, 'contact')}
            onClick={(event) => {
              event.preventDefault();
              onContact();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[var(--studio-navy)] px-3 py-2.5 text-[11px] font-bold text-white shadow-sm transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] min-[380px]:px-4 sm:gap-2 sm:px-5 sm:text-sm"
          >
            Discuss Your Project <ArrowUpRight size={15} />
          </a>
          <button
            type="button"
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            aria-expanded={menuOpen}
            aria-controls="studio-mobile-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#101522] transition-colors hover:bg-slate-50 lg:hidden"
          >
            <div className="pointer-events-none relative flex h-4 w-5 flex-col items-center justify-between">
              <span
                className={`h-0.5 w-full rounded bg-current transition-all duration-300 ${
                  menuOpen ? 'translate-y-[7px] rotate-45' : ''
                }`}
              />
              <span
                className={`h-0.5 w-full rounded bg-current transition-all duration-300 ${
                  menuOpen ? 'opacity-0' : ''
                }`}
              />
              <span
                className={`h-0.5 w-full rounded bg-current transition-all duration-300 ${
                  menuOpen ? '-translate-y-[7px] -rotate-45' : ''
                }`}
              />
            </div>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav
          id="studio-mobile-navigation"
          className="absolute right-4 top-full z-40 w-[min(260px,calc(100vw-2rem))] rounded-xl border border-slate-200 bg-white p-2 shadow-xl lg:hidden"
          aria-label="Mobile navigation"
        >
          {links.map((link) => {
            const href = routeHref(data.website.id, link.href);
            const isActive =
              link.href === ''
                ? currentRoute === 'home' || currentRoute === ''
                : currentRoute === link.href ||
                  currentRoute.startsWith(`${link.href}/`);
            return (
              <a
                key={link.href}
                href={href}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 hover:text-[var(--studio-primary)] ${isActive ? 'bg-blue-50 text-[var(--studio-primary)]' : 'text-[#101522]'}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
      <span className="sr-only">Current page: {currentRoute}</span>
    </header>
  );
}

const DEFAULT_BUDGET_OPTIONS = [
  'Under $10k',
  '$10k – $25k',
  '$25k – $50k',
  '$50k+',
];

function parseBudgetOptions(data: WebsiteThemePreviewData): string[] {
  const contactEntry = collection(data, 'contact')[0]?.content || {};
  const raw =
    contactEntry.budgetRanges ??
    contactEntry.budgetOptions ??
    contactEntry.budgets;
  if (Array.isArray(raw)) {
    return raw.map(valueText).map((s) => s.trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    return raw
      .split(/\r?\n|,/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return DEFAULT_BUDGET_OPTIONS;
}

function ProjectInquiryForm({ data }: { data: WebsiteThemePreviewData }) {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const contactEmail = data.company?.email;
  const budgetOptions = parseBudgetOptions(data);
  const cmsServices = collection(data, 'services')
    .map((entry) => valueText(entry.name))
    .filter(Boolean);
  const serviceOptions = cmsServices.length
    ? cmsServices
    : serviceFallbacks.map((item) => item.title);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting) return;
    setErrorMessage('');
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') || '').trim();
    const email = String(fields.get('email') || '').trim();
    const phone = String(fields.get('phone') || '').trim();
    const service = String(fields.get('service') || '').trim();
    const budget = String(fields.get('budget') || '').trim();
    const timeline = String(fields.get('timeline') || '').trim();
    const requirement = String(fields.get('requirement') || '').trim();
    const fullRequirements = [
      requirement,
      budget ? `Approximate budget: ${budget}` : '',
      timeline ? `Target timeline: ${timeline}` : '',
    ]
      .filter(Boolean)
      .join('\n\n');

    setSubmitting(true);
    try {
      const response = await fetch('/api/project-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: name,
          mobile: phone,
          email: email || undefined,
          projectType: service || undefined,
          requirements: fullRequirements,
        }),
      });
      if (!response.ok) {
        const result = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        throw new Error(result?.error || 'Unable to submit your request.');
      }
      setSubmitted(true);
    } catch (error) {
      if (contactEmail) {
        const body = [
          `Name: ${name}`,
          `Email: ${email}`,
          `Phone: ${phone}`,
          service ? `Service needed: ${service}` : '',
          budget ? `Approximate budget: ${budget}` : '',
          timeline ? `Timeline: ${timeline}` : '',
          '',
          'Project details:',
          requirement,
        ]
          .filter(Boolean)
          .join('\n');
        window.location.href = `mailto:${encodeURIComponent(contactEmail)}?subject=${encodeURIComponent(`Project inquiry from ${name}`)}&body=${encodeURIComponent(body)}`;
        setSubmitted(true);
      } else {
        setErrorMessage(
          error instanceof Error ? error.message : 'Unable to submit your request.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mt-6 rounded-xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
        Thank you! Your project inquiry has been submitted and our team will
        reach out shortly.
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold text-slate-700">
          Your name
          <input
            name="name"
            required
            maxLength={120}
            autoComplete="name"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Email address
          <input
            name="email"
            required
            type="email"
            maxLength={254}
            autoComplete="email"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Phone number
          <input
            name="phone"
            required
            type="tel"
            maxLength={32}
            autoComplete="tel"
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
          />
        </label>
        <label className="text-sm font-semibold text-slate-700">
          Service needed
          <select
            name="service"
            defaultValue={serviceOptions[0] || 'Product Engineering'}
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
          >
            {serviceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>
        {budgetOptions.length > 0 && (
          <label className="text-sm font-semibold text-slate-700">
            Approximate budget{' '}
            <span className="font-normal text-slate-400">(optional)</span>
            <select
              name="budget"
              defaultValue=""
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
            >
              <option value="">Prefer to discuss</option>
              {budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="text-sm font-semibold text-slate-700">
          Target timeline{' '}
          <span className="font-normal text-slate-400">(optional)</span>
          <select
            name="timeline"
            defaultValue=""
            className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
          >
            <option value="">Flexible</option>
            <option>Immediate (2–4 weeks)</option>
            <option>1–3 months</option>
            <option>3–6 months</option>
          </select>
        </label>
      </div>
      <label className="block text-sm font-semibold text-slate-700">
        Project details
        <textarea
          name="requirement"
          required
          maxLength={5000}
          rows={4}
          placeholder="Tell us about your goals, key features, or what you want to improve."
          className="mt-1.5 w-full resize-y rounded-lg border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-[var(--studio-primary)] focus:ring-2 focus:ring-blue-100"
        />
      </label>
      {errorMessage && (
        <p role="alert" className="text-sm text-red-700">
          {errorMessage}
        </p>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--studio-navy)] px-5 py-3 text-sm font-bold text-white transition hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? 'Submitting...' : 'Discuss Your Project'}{' '}
        <ArrowUpRight size={16} />
      </button>
    </form>
  );
}

function ContactDialog({
  data,
  onClose,
}: {
  data: WebsiteThemePreviewData;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-slate-950/60 p-4 pt-[max(env(safe-area-inset-top),1rem)] pb-[max(env(safe-area-inset-bottom),1rem)] backdrop-blur-sm [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="studio-contact-title"
        className="my-auto max-h-[min(92dvh,780px)] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl [scrollbar-width:none] [-ms-overflow-style:none] sm:p-7 [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--studio-primary)]">
              Discuss Your Project
            </p>
            <h2
              id="studio-contact-title"
              className="mt-2 text-2xl font-bold tracking-tight text-[#101522] sm:text-3xl"
            >
              Tell us what you’re planning
            </h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Share your service needs, timeline, and goals—our engineering team
              will follow up.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact form"
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X size={20} />
          </button>
        </div>
        <ProjectInquiryForm data={data} />
      </section>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  action,
}: {
  eyebrow: string;
  title: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-9 sm:gap-4">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[.12em] text-[#111827]">
          {eyebrow}
        </p>
        <h2 className="mt-2.5 text-[22px] font-bold leading-tight tracking-[-.04em] text-[#111827] sm:mt-3 sm:text-[38px] sm:tracking-[-.045em]">
          {title}
        </h2>
      </div>
      {action}
    </div>
  );
}

function WorkCards({
  entries,
  data,
  limit = 4,
  showProjectImages = true,
  hideImages = false,
  featuredFirst = false,
}: {
  entries: Entry[];
  data: WebsiteThemePreviewData;
  limit?: number;
  showProjectImages?: boolean;
  hideImages?: boolean;
  featuredFirst?: boolean;
}) {
  const mapped = entries.length
    ? entries.map((entry) => {
        const projectIdentity = `${entry.slug} ${valueText(entry.name)}`
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');
        const matchedProject = projectFallbacks.find((item) => {
          const itemKey = item.slug.replace(/[^a-z0-9]/g, '');
          return (
            projectIdentity.includes(itemKey) ||
            itemKey.includes(projectIdentity)
          );
        });
        const content = entry.content || {};
        const categoryText =
          valueText(content.category || content.shortDescription) ||
          matchedProject?.category ||
          'Product Engineering';
        const rawDesc = valueText(
          content.description || content.summary || content.subtitle,
        );
        const descriptionText =
          rawDesc && rawDesc.toLowerCase() !== categoryText.toLowerCase()
            ? rawDesc
            : matchedProject?.description || entryDescription(entry);
        const capabilities = Array.isArray(content.capabilities)
          ? (content.capabilities as unknown[]).map(valueText).filter(Boolean)
          : matchedProject?.capabilities || [];
        const techList = parseTechList(content, matchedProject?.tech || []);
        const isFeaturedTarget =
          projectIdentity.includes('shaivikai') ||
          entry.slug.toLowerCase().includes('shaivik-ai');
        return {
          title: valueText(entry.name) || 'Project',
          slug: entry.slug,
          category: categoryText,
          description: descriptionText,
          capabilities,
          tech: techList,
          isFeaturedTarget,
          image: hideImages
            ? undefined
            : showProjectImages
              ? imageValue(entry.content) || matchedProject?.image
              : imageValue(entry.content),
        };
      })
    : projectFallbacks.map((item, idx) => ({
        title: item.name,
        slug: item.slug,
        category: item.category,
        description: item.description,
        capabilities: item.capabilities,
        tech: item.tech,
        isFeaturedTarget: idx === 0,
        image: item.image,
      }));

  const ordered = featuredFirst
    ? [...mapped].sort(
        (a, b) => Number(b.isFeaturedTarget) - Number(a.isFeaturedTarget),
      )
    : mapped;
  const projects = ordered.slice(0, limit);

  return (
    <div className="grid gap-5 md:grid-cols-2">
      {projects.map((project, index) => {
        const isFeatured = featuredFirst && index === 0;
        if (isFeatured) {
          return (
            <a
              href={routeHref(data.website.id, `work/${project.slug}`)}
              key={`${project.slug}-${index}`}
              className="group relative grid overflow-hidden rounded-2xl border border-slate-200 bg-slate-950 text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] motion-reduce:transform-none motion-reduce:transition-none md:col-span-2 md:grid-cols-[1.02fr_.98fr]"
            >
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:p-11">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-block rounded-full bg-[var(--studio-primary)]/90 px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-white">
                      Featured Product
                    </span>
                    <span className="inline-block rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[.12em] text-blue-200">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="mt-5 text-2xl font-bold tracking-[-.04em] text-white sm:text-4xl lg:text-[42px] lg:leading-[1.08]">
                    {project.title}
                  </h3>
                  <p className="mt-3.5 max-w-lg text-sm leading-6 text-slate-300 sm:text-base sm:leading-7">
                    {project.description}
                  </p>
                  {project.capabilities.length > 0 && (
                    <ul className="mt-6 flex flex-wrap gap-2">
                      {project.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="rounded-md border border-white/15 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-200"
                        >
                          {cap}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
                  {project.tech.length > 0 && (
                    <p className="text-xs font-semibold tracking-wide text-slate-300">
                      {project.tech.join(' · ')}
                    </p>
                  )}
                  <span className="inline-flex h-10 items-center gap-2 rounded-lg bg-white px-4 text-xs font-bold text-[#0f172a] transition-colors duration-200 group-hover:bg-blue-50">
                    View Case Study
                    <ArrowRight
                      size={15}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </span>
                </div>
              </div>
              {project.image && (
                <div className="relative min-h-[260px] overflow-hidden bg-slate-900 md:min-h-[410px]">
                  <Image
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent md:bg-gradient-to-r md:from-slate-950/40 md:via-transparent" />
                </div>
              )}
            </a>
          );
        }

        return (
          <a
            href={routeHref(data.website.id, `work/${project.slug}`)}
            key={`${project.slug}-${index}`}
            className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white text-[#111827] shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] motion-reduce:transform-none motion-reduce:transition-none"
          >
            {project.image && (
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                <Image
                  src={project.image}
                  alt={`${project.title} — ${project.category}`}
                  fill
                  loading="lazy"
                  unoptimized
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none"
                />
              </div>
            )}
            <div className="flex flex-1 flex-col p-6">
              <p className="text-[11px] font-bold uppercase tracking-[.12em] text-[var(--studio-primary)]">
                {project.category}
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-[-.03em] text-[#111827] sm:text-2xl">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                {project.description}
              </p>
              {project.capabilities.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.capabilities.slice(0, 3).map((cap) => (
                    <li
                      key={cap}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-[11px] font-medium text-slate-700"
                    >
                      {cap}
                    </li>
                  ))}
                </ul>
              )}
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 text-xs">
                <span className="font-semibold text-slate-500">
                  {project.tech.join(' · ')}
                </span>
                <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 text-[#111827] transition-colors duration-200 group-hover:border-[var(--studio-navy)] group-hover:bg-[var(--studio-navy)] group-hover:text-white">
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </span>
              </div>
            </div>
          </a>
        );
      })}
    </div>
  );
}

function CtaBand({
  onContact,
  title,
  subtitle,
  ctaLabel,
  whatsapp,
}: {
  onContact: () => void;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  whatsapp?: string | null;
}) {
  const whatsappHref = whatsapp
    ? /^https?:\/\//i.test(whatsapp)
      ? whatsapp
      : `https://wa.me/${whatsapp.replace(/\D/g, '')}`
    : '';
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-12 pt-8 md:px-10 md:pb-16 lg:px-12">
      <div className="relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-2xl bg-[var(--studio-navy)] px-6 py-8 text-white sm:px-10 sm:py-10 lg:flex-row lg:items-center lg:px-12">
        <div className="relative max-w-2xl">
          <h2 className="text-[24px] font-bold tracking-[-.04em] sm:text-[36px]">
            {title || 'Have a product to build?'}
          </h2>
          <p className="mt-2 text-sm leading-6 text-white/90 sm:text-base">
            {subtitle ||
              'Tell us what you’re planning. We’ll help you define the architecture, scope, and right delivery approach.'}
          </p>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
          <button
            type="button"
            onClick={onContact}
            className="relative inline-flex w-full shrink-0 items-center justify-center gap-2.5 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#101522] transition duration-200 hover:bg-blue-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
          >
            {ctaLabel || 'Start a Project'} <ArrowUpRight size={17} />
          </button>
          {whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-bold text-white transition duration-200 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto"
            >
              Talk on WhatsApp
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

function StudioFooter({ data }: { data: WebsiteThemePreviewData }) {
  const configuredAddressLines = data.company?.address
    ? [data.company.address]
    : [
        [data.company?.street, data.company?.area].filter(Boolean).join(', '),
        [data.company?.city, data.company?.state, data.company?.postalCode]
          .filter(Boolean)
          .join(', '),
        data.company?.country,
      ].filter(Boolean);
  const addressLines = configuredAddressLines;
  const configuredSocialLinks = Object.entries(
    data.company?.socialLinks || {},
  ).filter(([, url]) => typeof url === 'string' && url.trim());
  const socialLinks = configuredSocialLinks;

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-9 text-sm text-slate-600 sm:grid-cols-2 md:px-10 lg:grid-cols-[1.1fr_1fr_.8fr] lg:px-12">
        <div>
          <a
            href={routeHref(data.website.id)}
            className="flex items-center gap-2 font-bold text-[#111827]"
          >
            <Image
              src="/theme-assets/shaivik-emblem.png"
              width={32}
              height={32}
              alt=""
              unoptimized
              className="h-8 w-8 object-contain"
            />
            Shaivik Technologies
          </a>
          <p className="mt-3 max-w-sm leading-6">
            {conciseCompanySummary(data.company?.description)}
          </p>
        </div>
        <div>
          <h2 className="font-bold text-[#101522]">Contact</h2>
          {addressLines.length > 0 && (
            <address className="mt-3 flex gap-2 not-italic leading-6">
              <MapPin size={17} className="mt-1 shrink-0 text-[var(--studio-primary)]" />
              <span>
                {addressLines.map((line, index) => (
                  <span key={`${line}-${index}`} className="block">
                    {line}
                  </span>
                ))}
              </span>
            </address>
          )}
          {data.company?.email && (
            <a
              href={`mailto:${data.company.email}`}
              target="_top"
              className="mt-2 flex items-center gap-2 hover:text-[var(--studio-primary)]"
            >
              <Mail size={16} className="text-[var(--studio-primary)]" />
              {data.company.email}
            </a>
          )}
          {(data.company?.phone || data.company?.alternatePhone) && (
            <a
              href={`tel:${(data.company.phone || data.company.alternatePhone || '').replace(/[^\d+]/g, '')}`}
              target="_top"
              className="mt-2 flex items-center gap-2 hover:text-[var(--studio-primary)]"
            >
              <Phone size={16} className="text-[var(--studio-primary)]" />
              {data.company.phone || data.company.alternatePhone}
            </a>
          )}
        </div>
        {socialLinks.length > 0 && (
          <div>
            <h2 className="font-bold text-[#101522]">Follow us</h2>
            <nav
              aria-label="Social media"
              className="mt-3 flex flex-wrap gap-2"
            >
              {socialLinks.map(([name, url]) => {
                return (
                  <a
                    key={name}
                    href={String(url)}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={name}
                    title={name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[var(--studio-navy)] transition hover:border-[var(--studio-primary)] hover:bg-blue-50 hover:text-[var(--studio-primary)]"
                  >
                    <SocialMark name={name} />
                  </a>
                );
              })}
            </nav>
          </div>
        )}
        <p className="border-t border-slate-200 pt-5 text-xs sm:col-span-2 lg:col-span-3">
          © {new Date().getFullYear()}{' '}
          {data.company?.companyName || 'Shaivik Technologies'}
        </p>
      </div>
    </footer>
  );
}

function SocialMark({ name }: { name: string }) {
  const platform = name.toLowerCase();
  if (platform === 'facebook' || platform === 'fb') {
    return (
      <span aria-hidden="true" className="text-lg font-bold">
        f
      </span>
    );
  }
  if (platform === 'linkedin' || platform === 'linked-in') {
    return (
      <span aria-hidden="true" className="text-xs font-bold">
        in
      </span>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".8" fill="currentColor" />
      </svg>
    );
  }
  if (platform === 'youtube') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="currentColor"
      >
        <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.7 15.3V8.7l5.7 3.3-5.7 3.3Z" />
      </svg>
    );
  }
  if (platform === 'github') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-[18px] w-[18px]"
        fill="currentColor"
      >
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.29-1.23-1.63-1.23-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.72 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.48-.28-5.09-1.24-5.09-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.24-5.11 5.51.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }
  if (platform === 'x' || platform === 'twitter') {
    return (
      <span aria-hidden="true" className="text-base font-semibold">
        𝕏
      </span>
    );
  }
  return <ExternalLink aria-hidden="true" size={17} />;
}

function CmsSectionList({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections
        .slice()
        .sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0))
        .map((section, index) => {
          const title = valueText(
            section.content?.heading ||
              section.content?.title ||
              section.sectionKey ||
              section.key ||
              section.type,
          );
          const paragraphs = allText(section.content).filter(
            (item) => item !== title,
          );
          const image = imageValue(section.content);
          return (
            <section
              key={section.id || section.sectionKey || index}
              className="mx-auto grid max-w-[1440px] gap-6 border-t border-slate-200 px-5 py-12 md:grid-cols-2 md:items-center md:px-10 lg:px-12"
            >
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[.12em] text-[var(--studio-primary)]">
                  {String(section.type || 'More').replace(/[_-]/g, ' ')}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#111827]">
                  {title}
                </h2>
                {paragraphs.length > 0 && (
                  <p className="mt-4 max-w-2xl text-[15px] leading-7 text-slate-600">
                    {paragraphs.join(' ')}
                  </p>
                )}
              </div>
              {image && (
                <div className="relative min-h-56 overflow-hidden rounded-xl bg-slate-100">
                  <Image
                    src={image}
                    alt={title}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              )}
            </section>
          );
        })}
    </>
  );
}

function StudioHome({
  data,
  page,
  onContact,
}: {
  data: WebsiteThemePreviewData;
  page?: WebsiteThemePreviewData['pages'][number];
  onContact: () => void;
}) {
  const work = collection(data, 'portfolio', 'projects', 'work');
  const services = collection(data, 'services');
  const solutions = collection(data, 'solutions');
  const deliverables = collection(data, 'capabilities', 'technologies');
  const testimonials = collection(data, 'testimonials');
  const homeServices = services.length
    ? services.slice(0, 6).map((entry) => {
        const matched = serviceFallbacks.find((item) =>
          valueText(entry.name)
            .toLowerCase()
            .includes(item.title.split(' ')[0].toLowerCase()),
        );
        const content = entry.content || {};
        const desc =
          valueText(content.description || content.shortDescription) ||
          matched?.description ||
          entryDescription(entry);
        return {
          title: valueText(entry.name) || 'Service',
          description: desc,
        };
      })
    : serviceFallbacks;
  const solutionDescriptions: Record<string, string> = {
    'scalable banking & payment ecosystems':
      'Secure, scalable digital platforms for payments, transaction workflows, and financial operations.',
    'patient portal & telehealth platforms':
      'HIPAA-ready patient experiences, appointment workflows, and remote consultation tools.',
    'high-conversion commerce engine':
      'Fast storefronts, catalog systems, and checkout flows built for reliability at scale.',
    'autonomous agent workflows':
      'Practical AI agents integrated with internal tools, knowledge bases, and approval steps.',
    'real-time fleet & order tracking':
      'Live dispatch, status updates, and route visibility across mobile and web operations.',
    'multi-tenant cloud platforms':
      'Isolated workspaces, role-based access, and observable SaaS foundations built for growth.',
  };
  const homeSolutions = solutions.length
    ? solutions.slice(0, 6).map((entry) => {
        const content = entry.content || {};
        const title = valueText(entry.name) || 'Solution';
        const industry = valueText(content.industry || content.category);
        const rawDesc = entryDescription(entry);
        const dedupedDesc =
          rawDesc && rawDesc.toLowerCase() !== industry.toLowerCase()
            ? rawDesc
            : solutionDescriptions[title.toLowerCase()] || '';
        return {
          title,
          industry,
          description: dedupedDesc,
        };
      })
    : solutionFallbacks.map((item) => ({
        ...item,
        industry: 'Industry Solution',
      }));
  const studioContent = collection(data, 'studio-content')[0]?.content || {};
  const rawHeroEyebrow = valueText(studioContent.heroEyebrow);
  const heroEyebrow =
    !rawHeroEyebrow || /super intelligent/i.test(rawHeroEyebrow)
      ? 'Product Engineering • AI • Digital Platforms'
      : rawHeroEyebrow;
  const heroTitle =
    valueText(studioContent.heroTitle) ||
    'We turn business ideas into digital products.';
  const heroDescription =
    valueText(studioContent.heroDescription) ||
    'A product engineering company building scalable mobile, web, SaaS, cloud, and AI-powered systems.';
  const primaryCtaLabel =
    valueText(studioContent.primaryCtaLabel) || 'Discuss Your Project';
  const secondaryCtaLabel =
    valueText(studioContent.secondaryCtaLabel) || 'View Our Work';
  const whatWeBuildTitle =
    valueText(studioContent.whatWeBuildTitle) ||
    'Products & platforms we deliver.';
  const whyShaivikTitle =
    valueText(studioContent.whyShaivikTitle) ||
    'Senior engineering, built for long-term scale.';
  const processTitle =
    valueText(studioContent.processTitle) ||
    'From architecture to lasting impact.';
  const rawCtaTitle = valueText(studioContent.ctaTitle);
  const ctaTitle =
    !rawCtaTitle || /^have a product idea\??$/i.test(rawCtaTitle)
      ? 'Have a product to build?'
      : rawCtaTitle;
  const rawCtaSubtitle = valueText(studioContent.ctaSubtitle);
  const ctaSubtitle =
    !rawCtaSubtitle ||
    /let[’']s discuss how we can build it together/i.test(rawCtaSubtitle)
      ? "Tell us what you're planning. We'll help you define the architecture, scope, and right delivery approach."
      : rawCtaSubtitle;
  const heroImage =
    imageValue(studioContent.heroImage) ||
    '/theme-assets/studio-office-hero-v2.png';
  const sections = page?.sections || [];
  const hasCmsDeliverables = deliverables.length > 0;
  const rawDeliverables = studioContent.deliverablesList;
  const parsedDeliverableTitles =
    typeof rawDeliverables === 'string' && rawDeliverables.trim()
      ? rawDeliverables
          .split(/\r?\n|,/)
          .map((item) => item.trim())
          .filter(Boolean)
      : [];
  const deliverablesList = parsedDeliverableTitles.length
    ? parsedDeliverableTitles.slice(0, 5).map((title, index) => ({
        title,
        description:
          deliverableFallbacks[index % deliverableFallbacks.length].description,
        Icon: deliverableFallbacks[index % deliverableFallbacks.length].icon,
      }))
    : hasCmsDeliverables
      ? deliverables.slice(0, 5).map((entry, index) => ({
          title: valueText(entry.name),
          description:
            entryDescription(entry) ||
            deliverableFallbacks[index % deliverableFallbacks.length].description,
          Icon: deliverableFallbacks[index % deliverableFallbacks.length].icon,
        }))
      : deliverableFallbacks;
  const studioDeliverables = deliverablesList;
  const parsedWhyItems = parseTitleDescList(
    studioContent.whyShaivikCards,
    whyShaivikItems,
  );
  const hasDuplicateWhy = parsedWhyItems.some((item) =>
    /engineering ownership|production-first architecture|senior ownership/i.test(
      item.title,
    ),
  );
  const studioWhyItems = hasDuplicateWhy ? whyShaivikItems : parsedWhyItems;
  const studioProcessSteps = parseTitleDescList(
    studioContent.processSteps,
    [
      {
        title: 'Discovery & Architecture',
        description:
          'Align on business goals, user flows, and a scalable technical blueprint before writing production code.',
      },
      {
        title: 'Iterative Build & QA',
        description:
          'Ship working milestones weekly with clean code reviews, responsive testing, and direct team visibility.',
      },
      {
        title: 'Launch & Long-Term Support',
        description:
          'Deploy reliably with monitoring, performance tuning, and ongoing product evolution.',
      },
    ],
  );
  const credibilityItems = [
    'Mobile Apps',
    'SaaS Platforms',
    'AI Systems',
    'Web Platforms',
    'Cloud Infrastructure',
  ];
  return (
    <>
      <main className="bg-white">
        <section className="relative mx-auto min-h-0 max-w-[1440px] overflow-hidden px-5 pb-8 pt-8 sm:min-h-[570px] sm:pb-10 sm:pt-14 md:px-10 lg:min-h-[620px] lg:px-12">
          <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[57%] bg-[radial-gradient(ellipse_at_30%_20%,#eaf3ff_0%,transparent_58%)] md:block" />
          <div className="relative z-10 max-w-[560px] md:pt-1 lg:pt-2">
            <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold uppercase tracking-[.12em] text-[#111827] sm:gap-4 sm:text-xs">
              {heroEyebrow}
            </p>
            <h1 className="mt-4 max-w-[560px] text-[28px] font-bold leading-[1.12] tracking-[-.04em] text-[#111827] sm:mt-8 sm:text-[54px] sm:leading-[1.04] sm:tracking-[-.055em] lg:mt-9 lg:text-[58px]">
              {heroTitle.includes('digital products') ? (
                <>
                  We turn business ideas into{' '}
                  <span className="text-[var(--studio-primary)]">digital products.</span>
                </>
              ) : (
                heroTitle
              )}
            </h1>
            <p className="mt-3.5 max-w-[465px] text-[14px] leading-[1.55] text-[#111827] sm:mt-5 sm:text-[18px]">
              {heroDescription}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8">
              <button
                type="button"
                onClick={onContact}
                className="inline-flex items-center gap-2 rounded-lg bg-[var(--studio-primary)] px-5 py-3 text-xs font-bold text-white shadow-sm transition duration-200 hover:brightness-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] sm:px-6 sm:text-sm"
              >
                {primaryCtaLabel} <ArrowUpRight size={17} />
              </button>
              <a
                href={routeHref(data.website.id, 'work')}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-[#111827] transition duration-200 hover:border-[var(--studio-navy)] hover:text-[var(--studio-navy)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--studio-primary)] sm:px-6 sm:text-sm"
              >
                <Play size={13} fill="currentColor" />
                {secondaryCtaLabel}
              </a>
            </div>
          </div>
          <div className="relative mt-7 h-[220px] overflow-hidden rounded-xl bg-[#e8f1fc] sm:mt-8 sm:h-[350px] md:absolute md:bottom-0 md:right-0 md:mt-0 md:h-[82%] md:w-[54%] md:rounded-none md:rounded-tl-[110px] lg:w-[53%]">
            <Image
              src={heroImage}
              alt="Shaivik Technologies engineering studio"
              fill
              priority
              unoptimized
              className="object-cover object-center"
            />
          </div>
        </section>

        <section
          aria-label="Core engineering capabilities"
          className="border-y border-slate-200/80 bg-slate-50/60"
        >
          <div className="mx-auto flex max-w-[1440px] flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-semibold text-[#111827] sm:gap-x-5 sm:text-sm">
              {credibilityItems.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-3 sm:gap-5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                  )}
                  <span>{item}</span>
                </span>
              ))}
            </div>
            <p className="text-xs font-bold uppercase tracking-[.12em] text-[var(--studio-primary)]">
              Designed. Engineered. Deployed. Supported.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <SectionHeading
            eyebrow="Selected Work"
            title="Our Work"
            action={
              <a
                href={routeHref(data.website.id, 'work')}
                className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-[#111827] transition hover:text-[var(--studio-primary)]"
              >
                View All Work <ArrowUpRight size={17} />
              </a>
            }
          />
          <WorkCards entries={work} data={data} limit={3} featuredFirst />
        </section>

        <section className="border-y border-slate-200/80 bg-slate-50/70">
          <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              eyebrow="Engineering Proof"
              title="Built for production, not prototypes."
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {engineeringProofItems.map((item) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <h3 className="text-base font-bold tracking-tight text-[#111827] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <SectionHeading
            eyebrow="What We Build"
            title={whatWeBuildTitle}
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {studioDeliverables.map(
              (
                {
                  title,
                  description,
                  icon,
                  Icon,
                }: {
                  title: string;
                  description?: string;
                  icon?: LucideIcon;
                  Icon?: LucideIcon;
                },
                index,
              ) => {
                const Glyph =
                  Icon ||
                  icon ||
                  deliverableFallbacks[index % deliverableFallbacks.length].icon;
                return (
                  <article
                    key={`${title}-${index}`}
                    className="flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition duration-200 hover:border-slate-300"
                  >
                    <Glyph
                      size={26}
                      strokeWidth={2}
                      className="text-[var(--studio-primary)]"
                    />
                    <h3 className="mt-4 text-base font-bold text-[#111827]">
                      {title}
                    </h3>
                    {description && (
                      <p className="mt-1.5 text-xs leading-5 text-slate-600">
                        {description}
                      </p>
                    )}
                  </article>
                );
              },
            )}
          </div>
        </section>

        <section className="border-y border-slate-200/80 bg-slate-50/70">
          <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              eyebrow="Why Shaivik"
              title={whyShaivikTitle}
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {studioWhyItems.map((item, i) => (
                <article
                  key={item.title}
                  className="rounded-xl border border-slate-200 bg-white p-5 sm:p-6"
                >
                  <span className="text-xs font-bold text-[var(--studio-primary)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-base font-bold tracking-tight text-[#111827] sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
          <SectionHeading
            eyebrow="How We Help"
            title="Services"
            action={
              <a
                href={routeHref(data.website.id, 'services')}
                className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-[#111827] hover:text-[var(--studio-primary)]"
              >
                View All Services <ArrowUpRight size={17} />
              </a>
            }
          />
          <div className="divide-y divide-slate-200 border-y border-slate-200">
            {homeServices.map((item, i) => (
              <a
                key={`${item.title}-${i}`}
                href={routeHref(data.website.id, 'services')}
                className="group flex flex-col justify-between gap-3 py-5 transition-colors duration-200 hover:bg-slate-50/80 sm:flex-row sm:items-center sm:px-3"
              >
                <div className="flex items-baseline gap-4 sm:gap-6">
                  <span className="text-xs font-bold text-[var(--studio-primary)]">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="text-base font-bold tracking-tight text-[#111827] transition-colors group-hover:text-[var(--studio-primary)] sm:text-lg">
                      {item.title}
                    </h3>
                    {item.description && (
                      <p className="mt-1 max-w-2xl text-sm leading-6 text-slate-600">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
                <ArrowRight
                  size={17}
                  className="hidden shrink-0 text-slate-400 transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--studio-primary)] sm:block motion-reduce:transition-none"
                />
              </a>
            ))}
          </div>
        </section>

        <section className="border-t border-slate-200/70 bg-slate-50/40">
          <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              eyebrow="Capabilities"
              title="Solutions we can engineer"
              action={
                <a
                  href={routeHref(data.website.id, 'solutions')}
                  className="mb-1 inline-flex items-center gap-2 text-sm font-bold text-[#111827] hover:text-[var(--studio-primary)]"
                >
                  View All Solutions <ArrowUpRight size={17} />
                </a>
              }
            />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {homeSolutions.map((item, i) => (
                <a
                  key={`${item.title}-${i}`}
                  href={routeHref(data.website.id, 'solutions')}
                  className="group flex flex-col rounded-xl border border-slate-200 bg-white p-5 transition duration-200 hover:-translate-y-0.5 hover:shadow-md sm:p-6 motion-reduce:transform-none motion-reduce:transition-none"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[.1em] text-slate-500">
                      {item.industry || 'Industry Solution'}
                    </span>
                    <span className="text-xs font-bold text-[var(--studio-primary)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold tracking-tight text-[#111827] transition-colors group-hover:text-[var(--studio-primary)]">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-6 text-slate-600">
                      {item.description}
                    </p>
                  )}
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-slate-200/80 bg-white">
          <div className="mx-auto max-w-[1440px] px-5 py-12 md:px-10 md:py-16 lg:px-12 lg:py-20">
            <SectionHeading
              eyebrow="Delivery Process"
              title={processTitle}
            />
            <div className="grid gap-5 md:grid-cols-3">
              {studioProcessSteps.map((step, i) => (
                <article
                  key={step.title}
                  className="relative border-t-2 border-slate-200 pt-5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--studio-primary)]">
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {i < studioProcessSteps.length - 1 && (
                      <span aria-hidden="true" className="hidden text-slate-300 md:inline">
                        →
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[#111827] sm:text-xl">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {testimonials.length > 0 && (
          <section className="border-t border-slate-200/80 bg-slate-50/70">
            <div className="mx-auto max-w-[1440px] px-5 py-10 md:px-10 lg:px-12 lg:py-12">
              <SectionHeading
                eyebrow="Client Feedback"
                title="What Clients Say"
              />
              <div className="grid gap-5 md:grid-cols-2">
                {testimonials.slice(0, 4).map((item, i) => {
                  const content = item.content || {};
                  const quote = valueText(
                    content.review ||
                      content.quote ||
                      content.testimonial ||
                      content.message,
                  );
                  const role = valueText(
                    content.designation || content.role || content.company,
                  );
                  return (
                    <blockquote
                      key={item.id || item.slug || i}
                      className="rounded-xl border border-slate-200 bg-white p-6"
                    >
                      {quote && (
                        <p className="text-sm leading-7 text-slate-700 sm:text-base">
                          “{quote}”
                        </p>
                      )}
                      <footer className="mt-4 text-sm font-bold text-[#111827]">
                        {valueText(item.name)}
                        {role && (
                          <span className="font-normal text-slate-500">
                            {' '}
                            · {role}
                          </span>
                        )}
                      </footer>
                    </blockquote>
                  );
                })}
              </div>
            </div>
          </section>
        )}

        {sections.length > 0 && <CmsSectionList sections={sections} />}
        <CtaBand
          onContact={onContact}
          title={ctaTitle || 'Have a product to build?'}
          subtitle={
            ctaSubtitle ||
            "Tell us what you're planning. We'll help you define the architecture, scope, and right delivery approach."
          }
          ctaLabel="Start a Project"
          whatsapp={data.company?.whatsapp}
        />
      </main>
    </>
  );
}

function GenericCollectionPage({
  title,
  eyebrow,
  description,
  entries,
  data,
  image,
  fallback = [],
  onContact,
}: {
  title: string;
  eyebrow: string;
  description: string;
  entries: Entry[];
  data: WebsiteThemePreviewData;
  image: string;
  fallback?: Array<{ title: string; description: string; image?: string }>;
  onContact: () => void;
}) {
  const entriesWithFallbackImages = entries.map((entry, index) => {
    const fallbackImage = fallback.length
      ? fallback[index % fallback.length]?.image
      : undefined;
    if (imageValue(entry.content) || !fallbackImage) return entry;
    return {
      ...entry,
      content: { ...entry.content, image: fallbackImage },
    };
  });

  return (
    <main
      className={`mx-auto max-w-[1440px] px-5 md:px-10 lg:px-12 ${eyebrow === 'Contact' ? 'pb-6' : 'min-h-[70vh] pb-12'}`}
    >
      <section
        className={`grid min-h-0 items-center gap-8 lg:gap-14 ${eyebrow === 'Contact' ? 'pb-4 pt-8 sm:pb-6 sm:pt-10 md:grid-cols-1' : 'py-8 sm:py-12 md:min-h-[440px] md:grid-cols-[.9fr_1.1fr] md:py-16 lg:min-h-[530px]'}`}
      >
        <div className="py-2 sm:py-3">
          <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--studio-primary)]">
            {eyebrow}
          </p>
          <h1 className="mt-4 max-w-2xl text-[32px] font-bold leading-[1.08] tracking-[-.045em] text-[#111827] sm:mt-6 sm:text-5xl sm:leading-[1.04] sm:tracking-[-.05em] lg:text-[62px]">
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-7 text-slate-600 sm:mt-5 sm:text-lg sm:leading-8">
            {description}
          </p>
          <button
            type="button"
            onClick={onContact}
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[var(--studio-primary)] px-5 py-3 text-sm font-bold text-white shadow-sm transition hover:brightness-90 sm:mt-7 sm:px-6"
          >
            Let’s talk <ArrowUpRight size={17} />
          </button>
        </div>
        {eyebrow !== 'Contact' && (
          <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden rounded-2xl border border-slate-200 bg-[radial-gradient(circle_at_center,#eaf3ff_0%,#f8fafc_70%)] sm:min-h-[360px] lg:min-h-[440px]">
            {image ? (
              <>
                <Image
                  src={image}
                  alt=""
                  fill
                  unoptimized
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
                <Image
                  src="/theme-assets/shaivik-emblem.png"
                  alt="Shaivik Technologies"
                  width={36}
                  height={36}
                  unoptimized
                  className="absolute bottom-4 left-4 h-9 w-9 rounded-lg object-contain"
                />
              </>
            ) : (
              <Image
                src="/theme-assets/shaivik-emblem.png"
                alt="Shaivik Technologies"
                width={160}
                height={160}
                unoptimized
                className="h-28 w-28 object-contain sm:h-40 sm:w-40"
              />
            )}
          </div>
        )}
      </section>
      {entriesWithFallbackImages.length > 0 && (
        <section className="pb-8 pt-4">
          <SectionHeading
            eyebrow={eyebrow}
            title={
              eyebrow === 'Our Work'
                ? 'Selected work'
                : `Explore ${eyebrow.toLowerCase()}`
            }
          />
          <WorkCards
            entries={entriesWithFallbackImages}
            data={data}
            limit={12}
            showProjectImages={eyebrow === 'Our Work'}
            hideImages={eyebrow === 'Solutions' || eyebrow === 'Services'}
          />
        </section>
      )}
      {entries.length === 0 && fallback.length > 0 && (
        <section className="py-8">
          <SectionHeading
            eyebrow="What we do"
            title={
              eyebrow === 'Our Work'
                ? 'Selected work'
                : `Explore ${eyebrow.toLowerCase()}`
            }
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {fallback.map((item, i) => (
              <article
                key={item.title}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white transition hover:-translate-y-1 hover:shadow-lg"
              >
                {!item.image &&
                (eyebrow === 'Solutions' || eyebrow === 'Services') ? (
                  <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                    <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                ) : (
                  <div
                    className={`relative h-52 overflow-hidden ${item.image ? 'bg-slate-100' : 'bg-[radial-gradient(ellipse_at_top_right,#dbeafe,transparent_55%),linear-gradient(135deg,#f8fafc,#e2e8f0)]'}`}
                  >
                    {item.image && (
                      <Image
                        src={item.image}
                        alt=""
                        fill
                        unoptimized
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                )}
                <div className="p-5 sm:p-6">
                  <h2 className="text-xl font-bold tracking-tight text-[#111827]">
                    {item.title}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-slate-600">
                    {item.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function StudioTheme({
  data,
  currentRoute,
}: {
  data: WebsiteThemePreviewData;
  currentRoute: string;
}) {
  const [contactOpen, setContactOpen] = useState(false);
  const route =
    currentRoute
      .trim()
      .toLowerCase()
      .replace(/^\/+|\/+$/g, '') || 'home';
  const isHome = route === 'home';
  const page =
    data.pages.find((item) => item.slug.toLowerCase() === route) ||
    (isHome
      ? data.pages.find((item) => item.slug.toLowerCase() === 'home')
      : undefined);
  const studioContent = collection(data, 'studio-content')[0]?.content || {};
  const routeConfig: Record<
    string,
    {
      title: string;
      eyebrow: string;
      description: string;
      collections: string[];
    }
  > = {
    work: {
      title:
        valueText(studioContent.workTitle) ||
        'Products we have built for real businesses.',
      eyebrow: 'Our Work',
      description:
        valueText(studioContent.workDescription) ||
        'A selection of product, mobile, web and AI engagements.',
      collections: ['portfolio', 'projects', 'work'],
    },
    portfolio: {
      title:
        valueText(studioContent.workTitle) ||
        'Products we have built for real businesses.',
      eyebrow: 'Our Work',
      description:
        valueText(studioContent.workDescription) ||
        'A selection of product, mobile, web and AI engagements.',
      collections: ['portfolio', 'projects', 'work'],
    },
    services: {
      title:
        valueText(studioContent.servicesTitle) ||
        'From idea to a scalable product.',
      eyebrow: 'Services',
      description:
        valueText(studioContent.servicesDescription) ||
        'We help teams take ideas from the first sketch to launch and beyond.',
      collections: ['services'],
    },
    solutions: {
      title:
        valueText(studioContent.solutionsTitle) ||
        'Technology that solves real business challenges.',
      eyebrow: 'Solutions',
      description:
        valueText(studioContent.solutionsDescription) ||
        'Purpose-built digital solutions for the way your business works.',
      collections: ['solutions'],
    },
    about: {
      title:
        valueText(studioContent.aboutTitle) ||
        'Building technology for a better business world.',
      eyebrow: 'About Us',
      description: conciseCompanySummary(data.company?.description),
      collections: [],
    },
    contact: {
      title:
        valueText(studioContent.contactTitle) ||
        'Let’s build something together.',
      eyebrow: 'Contact',
      description:
        valueText(studioContent.contactDescription) ||
        'Tell us what you are working on. We would love to hear about it.',
      collections: [],
    },
  };
  const routeName = route.split('/')[0];
  const config = routeConfig[routeName];
  const entries = config ? collection(data, ...config.collections) : [];
  const sections = page?.sections || [];
  const email = data.company?.email;
  const renderSubpage = () => {
    if (isHome)
      return (
        <StudioHome
          data={data}
          page={page}
          onContact={() => setContactOpen(true)}
        />
      );
    if (route.startsWith('work/') || route.startsWith('case-study/')) {
      const slug = route.split('/').slice(1).join('/');
      const item = [
        ...collection(data, 'portfolio', 'projects', 'work'),
        ...collection(data, 'case-studies', 'case_studies'),
      ].find((entry) => entry.slug === slug);
      if (!item) return <NotFound data={data} />;
      const image = imageValue(item.content);
      return (
        <main className="mx-auto min-h-[70vh] max-w-[1100px] px-5 py-12 md:px-10 md:py-16">
          <a
            href={routeHref(data.website.id, 'work')}
            className="text-sm font-bold text-[var(--studio-primary)]"
          >
            ← All work
          </a>
          <p className="mt-8 text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
            Case Study
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[#111827] sm:text-6xl">
            {valueText(item.name)}
          </h1>
          {image && (
            <div className="relative mt-8 aspect-[16/8] overflow-hidden rounded-2xl bg-slate-100">
              <Image
                src={image}
                alt={valueText(item.name)}
                fill
                unoptimized
                className="object-cover"
              />
            </div>
          )}
          {(() => {
            const content = item.content || {};
            const problem = valueText(content.problem || content.challenge);
            const solution = valueText(content.solution || content.approach);
            const outcome = valueText(
              content.outcome || content.impact || content.result,
            );
            const tech = Array.isArray(content.techStack || content.technologies)
              ? ((content.techStack || content.technologies) as unknown[])
                  .map(valueText)
                  .filter(Boolean)
              : [];
            return (
              <>
                <p className="mt-8 max-w-3xl whitespace-pre-line text-lg leading-8 text-slate-600">
                  {entryDescription(item) || allText(item.content).join('\n\n')}
                </p>
                {(problem || solution || outcome) && (
                  <div className="mt-8 grid gap-5 md:grid-cols-3">
                    {problem && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                          Problem
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {problem}
                        </p>
                      </div>
                    )}
                    {solution && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                          Solution
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {solution}
                        </p>
                      </div>
                    )}
                    {outcome && (
                      <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                        <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                          Outcome
                        </h2>
                        <p className="mt-2 text-sm leading-6 text-slate-700">
                          {outcome}
                        </p>
                      </div>
                    )}
                  </div>
                )}
                {tech.length > 0 && (
                  <div className="mt-6 flex flex-wrap gap-2">
                    {tech.map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-semibold text-slate-700"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </>
            );
          })()}
        </main>
      );
    }
    if (!config) return <NotFound data={data} />;
    const description =
      (page && valueText(page.description)) || config.description;
    const title = (page && valueText(page.title)) || config.title;
    const fallback =
      routeName === 'services'
        ? serviceFallbacks
        : routeName === 'solutions'
          ? solutionFallbacks
          : routeName === 'about'
            ? parseTitleDescList(studioContent.aboutCards, [
                {
                  title: 'Product-minded partnership',
                  description:
                    'We work alongside your team from discovery through delivery.',
                },
                {
                  title: 'Built for the long term',
                  description:
                    'Our focus is useful technology that grows with your business.',
                },
                {
                  title: 'Craft with purpose',
                  description:
                    'Thoughtful design and engineering help turn complex problems into clear experiences.',
                },
              ]).map((item, idx) => ({
                ...item,
                image: [
                  imageValue(studioContent.aboutCard1Image) ||
                    '/theme-assets/about-partnership.jpg',
                  imageValue(studioContent.aboutCard2Image) ||
                    '/theme-assets/about-long-term.jpg',
                  imageValue(studioContent.aboutCard3Image) ||
                    '/theme-assets/about-craft.jpg',
                ][idx % 3],
              }))
            : [];
    const pageImages: Record<string, string> = {
      work:
        imageValue(studioContent.workBannerImage) ||
        '/theme-assets/project-multivendor.png',
      portfolio:
        imageValue(studioContent.workBannerImage) ||
        '/theme-assets/project-multivendor.png',
      services: '',
      solutions:
        imageValue(studioContent.solutionsBannerImage) ||
        '/theme-assets/project-aurora.png',
      about:
        imageValue(studioContent.aboutBannerImage) ||
        '/theme-assets/studio-office-hero-v2.png',
      contact: '',
    };
    const normalizeText = (value: string) =>
      value.replace(/\s+/g, ' ').trim().toLowerCase();
    const normalizedDescription = normalizeText(description);
    const uniqueSections = sections.filter((section) => {
      const sectionText = normalizeText(allText(section.content).join(' '));
      return !sectionText || sectionText !== normalizedDescription;
    });
    return (
      <>
        <GenericCollectionPage
          title={title}
          eyebrow={config.eyebrow}
          description={description}
          entries={entries}
          data={data}
          image={
            pageImages[routeName] ?? '/theme-assets/studio-office-hero-v2.png'
          }
          fallback={fallback}
          onContact={() => setContactOpen(true)}
        />
        {uniqueSections.length > 0 && (
          <CmsSectionList sections={uniqueSections} />
        )}
        {routeName === 'about' && (
          <section className="mx-auto max-w-[1440px] px-5 pb-10 md:px-10 lg:px-12">
            <div className="grid gap-6 rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 lg:grid-cols-3">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                  How We Work
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#111827]">
                  Founder-led engineering team
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Direct collaboration with senior engineers and product
                  designers from initial discovery through production launch.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                  Technology Focus
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#111827]">
                  Mobile, Web &amp; Applied AI
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  Modern TypeScript, Next.js, React Native, cloud APIs, and
                  production AI integrations built for reliability and speed.
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[var(--studio-primary)]">
                  Engagement Model
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#111827]">
                  Built for long-term ownership
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">
                  {data.company?.city || data.company?.country
                    ? `Based in ${[data.company?.city, data.company?.country].filter(Boolean).join(', ')}, partnering with teams globally with transparent milestones and ongoing support.`
                    : 'Partnering with ambitious teams globally with transparent milestones, clean handoffs, and ongoing support.'}
                </p>
              </div>
            </div>
          </section>
        )}
        {routeName === 'contact' && (
          <section className="mx-auto max-w-[1440px] px-5 pb-14 md:px-10 lg:px-12">
            <div className="grid gap-8 lg:grid-cols-[1.2fr_.8fr]">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[var(--studio-primary)]">
                  Project Inquiry
                </p>
                <h2 className="mt-2 text-2xl font-bold text-[#111827]">
                  Tell us about your project
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Share your service needs, approximate budget, and timeline.
                </p>
                <ProjectInquiryForm data={data} />
              </div>
              <div className="h-fit rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-[#111827]">
                  Direct Contact
                </h2>
                <p className="mt-1.5 text-sm text-slate-600">
                  Prefer a direct conversation? Reach us on email, phone, or
                  WhatsApp.
                </p>
                <div className="mt-5 space-y-3">
                  {email && (
                    <a
                      href={`mailto:${email}`}
                      target="_top"
                      className="flex items-center gap-3 font-semibold text-[var(--studio-primary)] hover:underline"
                    >
                      <Mail size={20} className="shrink-0" />
                      <span className="break-all">{email}</span>
                    </a>
                  )}
                  {data.company?.phone && (
                    <a
                      href={`tel:${data.company.phone.replace(/[^\d+]/g, '')}`}
                      target="_top"
                      className="flex items-center gap-3 font-medium text-slate-700 hover:text-[var(--studio-primary)]"
                    >
                      <Phone
                        size={20}
                        className="shrink-0 text-[var(--studio-primary)]"
                      />
                      <span>{data.company.phone}</span>
                    </a>
                  )}
                </div>
                {data.company?.whatsapp && (
                  <a
                    href={
                      /^https?:\/\//i.test(data.company.whatsapp)
                        ? data.company.whatsapp
                        : `https://wa.me/${data.company.whatsapp.replace(/\D/g, '')}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-[#16a34a] px-5 py-3 text-base font-bold text-white shadow-sm transition hover:bg-[#15803d]"
                  >
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      className="h-6 w-6 shrink-0 fill-current"
                    >
                      <path d="M12.03 2a9.94 9.94 0 0 0-8.44 15.2L2 22l4.94-1.56A9.95 9.95 0 1 0 12.03 2Zm5.8 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-3 0-1.43.75-2.13 1.01-2.42.27-.29.58-.36.77-.36h.56c.18 0 .42-.07.66.5.24.58.83 2.02.9 2.17.07.14.12.31.02.5-.1.2-.15.32-.29.49-.15.17-.31.38-.44.51-.14.14-.3.3-.13.59.17.29.76 1.25 1.63 2.03 1.12 1 2.07 1.31 2.36 1.46.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.2-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.49.22.56.34.07.12.07.69-.17 1.37Z" />
                    </svg>
                    <span>Chat on WhatsApp</span>
                  </a>
                )}
              </div>
            </div>
          </section>
        )}
      </>
    );
  };
  return (
    <div
      className="min-h-screen overflow-x-hidden bg-white pb-[env(safe-area-inset-bottom)] font-sans text-[#111827]"
      style={
        {
          fontFamily: 'Montserrat, Arial, sans-serif',
          '--studio-primary':
            data.company?.primaryColor ||
            data.draftTheme?.designTokens?.colors?.primary ||
            blue,
          '--studio-navy':
            data.company?.secondaryColor ||
            data.draftTheme?.designTokens?.colors?.secondary ||
            navy,
        } as CSSProperties
      }
    >
      <StudioHeader
        data={data}
        currentRoute={route}
        onContact={() => setContactOpen(true)}
      />
      {renderSubpage()}
      {!isHome && (
        <CtaBand
          onContact={() => setContactOpen(true)}
          whatsapp={data.company?.whatsapp}
        />
      )}
      <StudioFooter data={data} />
      {contactOpen && (
        <ContactDialog data={data} onClose={() => setContactOpen(false)} />
      )}
    </div>
  );
}

function NotFound({ data }: { data: WebsiteThemePreviewData }) {
  return (
    <main className="grid min-h-[65vh] place-items-center px-6 text-center">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-[var(--studio-primary)]">
          404
        </p>
        <h1 className="mt-3 text-4xl font-bold text-[#111827]">
          Page not found
        </h1>
        <p className="mt-3 text-slate-600">
          This page is not part of{' '}
          {data.company?.companyName || data.website.name} yet.
        </p>
        <a
          className="mt-6 inline-flex rounded-lg bg-[var(--studio-navy)] px-5 py-3 text-sm font-bold text-white"
          href={routeHref(data.website.id)}
        >
          Back to home
        </a>
      </div>
    </main>
  );
}

export { StudioTheme as ShaivikStudioV2Theme };
