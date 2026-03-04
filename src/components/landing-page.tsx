'use client';

import Link from 'next/link';
import { useI18n } from '@/components/i18n-provider';
import { LanguageSwitcher } from '@/components/language-switcher';
import {
  ArrowRight,
  Download,
  Users,
  Monitor,
  Shield,
  Zap,
  CheckCircle2,
  Ruler,
  HardHat,
  FileSearch,
  Map,
  Calculator,
  RefreshCw,
  Building2,
  ChevronRight,
  Package,
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface AppData {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string;
  latestVersion: string | null;
}

interface LandingPageProps {
  apps: AppData[];
  totalDownloads: number;
}

const iconMap: Record<string, React.ElementType> = {
  Ruler,
  HardHat,
  FileSearch,
  Map,
  Calculator,
  RefreshCw,
};

const categoryColors: Record<string, string> = {
  architecture: 'from-purple-500 to-purple-700',
  engineering: 'from-cyan-500 to-cyan-700',
  construction: 'from-orange-500 to-orange-700',
  surveying: 'from-green-500 to-green-700',
  general: 'from-gray-500 to-gray-700',
};

const categoryBadge: Record<string, string> = {
  architecture: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  engineering: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  construction: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  surveying: 'bg-green-500/10 text-green-400 border-green-500/20',
  general: 'bg-gray-500/10 text-gray-400 border-gray-500/20',
};

export function LandingPage({ apps, totalDownloads }: LandingPageProps) {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0b14] text-white overflow-x-hidden">
      {/* ========== NAVBAR ========== */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0b14]/90 backdrop-blur-xl border-b border-white/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
              <Building2 className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              AEC <span className="text-blue-400">Nexus</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#solutions" className="text-sm text-gray-400 hover:text-white transition-colors">
              {t.nav.solutions}
            </a>
            <a href="#about" className="text-sm text-gray-400 hover:text-white transition-colors">
              {t.nav.about}
            </a>
            <a href="#software" className="text-sm text-gray-400 hover:text-white transition-colors">
              {t.nav.home}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <LanguageSwitcher variant="dark" />
            <Link
              href="/login"
              className="px-4 py-2 text-sm font-medium bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors"
            >
              {t.nav.login}
            </Link>
          </div>
        </div>
      </nav>

      {/* ========== HERO ========== */}
      <section className="relative pt-32 pb-20 md:pt-44 md:pb-32">
        {/* Background effects */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-600/8 rounded-full blur-[120px]" />
          <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-8">
              <Zap className="w-3.5 h-3.5" />
              {t.hero.badge}
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight mb-6">
              {t.hero.title}{' '}
              <span className="bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                {t.hero.titleHighlight}
              </span>
            </h1>

            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed">
              {t.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#solutions"
                className="group flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all"
              >
                {t.hero.cta}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <Link
                href="/login"
                className="flex items-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-medium rounded-xl transition-all"
              >
                {t.hero.ctaSecondary}
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Stats bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/5">
            {[
              { value: apps.length.toString(), label: t.stats.software, icon: Monitor },
              { value: totalDownloads.toLocaleString(), label: t.stats.downloads, icon: Download },
              { value: '150+', label: t.stats.clients, icon: Users },
              { value: '99.9%', label: t.stats.uptime, icon: Shield },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-center py-8 px-4 bg-white/[0.02] hover:bg-white/[0.04] transition-colors"
              >
                <stat.icon className="w-5 h-5 text-blue-400 mb-3" />
                <p className="text-2xl md:text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== SOLUTIONS ========== */}
      <section id="solutions" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              {t.solutions.sectionLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.solutions.title}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.solutions.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {t.solutions.items.map((item, i) => {
              const Icon = iconMap[item.icon] || Package;
              return (
                <div
                  key={i}
                  className="group p-6 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 hover:bg-white/[0.05] transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center mb-5 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========== ABOUT ========== */}
      <section id="about" className="py-24 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
                {t.about.sectionLabel}
              </p>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t.about.title}
              </h2>
              <p className="text-gray-400 leading-relaxed mb-4">
                {t.about.description1}
              </p>
              <p className="text-gray-400 leading-relaxed">
                {t.about.description2}
              </p>
            </div>

            <div className="space-y-6">
              {t.about.values.map((value, i) => (
                <div
                  key={i}
                  className="flex gap-4 p-5 rounded-xl bg-white/[0.03] border border-white/5"
                >
                  <div className="mt-0.5">
                    <CheckCircle2 className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{value.title}</h3>
                    <p className="text-sm text-gray-400">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== SOFTWARE LIST ========== */}
      <section id="software" className="py-24 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-blue-950/10 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-blue-400 text-sm font-semibold uppercase tracking-wider mb-3">
              {t.softwareList.sectionLabel}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t.softwareList.title}
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              {t.softwareList.subtitle}
            </p>
          </div>

          {apps.length === 0 ? (
            <div className="text-center py-16 rounded-2xl bg-white/[0.02] border border-white/5">
              <Package className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-500">{t.softwareList.noSoftware}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {apps.map((app) => {
                const catLabel =
                  t.softwareList.categories[
                    app.category as keyof typeof t.softwareList.categories
                  ] || app.category;
                return (
                  <div
                    key={app.id}
                    className="group relative rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/30 transition-all duration-300 overflow-hidden"
                  >
                    {/* Gradient top bar */}
                    <div
                      className={`h-1 bg-gradient-to-r ${
                        categoryColors[app.category] || categoryColors.general
                      }`}
                    />
                    <div className="p-6">
                      <div className="flex items-start justify-between mb-3">
                        <h3 className="text-lg font-semibold">{app.name}</h3>
                        <span
                          className={`text-xs font-medium px-2.5 py-0.5 rounded-full border ${
                            categoryBadge[app.category] || categoryBadge.general
                          }`}
                        >
                          {catLabel}
                        </span>
                      </div>
                      <p className="text-sm text-gray-400 mb-5 leading-relaxed">
                        {app.description || '—'}
                      </p>

                      <div className="flex items-center justify-between pt-4 border-t border-white/5">
                        {app.latestVersion ? (
                          <>
                            <span className="text-xs text-gray-500 font-mono">
                              {t.softwareList.version} {app.latestVersion}
                            </span>
                            <Link
                              href="/login"
                              className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-500 text-sm font-medium rounded-lg transition-colors"
                            >
                              <Download className="w-3.5 h-3.5" />
                              {t.softwareList.download}
                            </Link>
                          </>
                        ) : (
                          <span className="text-xs text-gray-600 italic">
                            {t.softwareList.noVersion}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ========== CTA ========== */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="relative rounded-3xl overflow-hidden">
            {/* bg */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-blue-800" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(255,255,255,0.15),transparent_50%)]" />

            <div className="relative py-16 px-8 md:px-16 text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                {t.cta.title}
              </h2>
              <p className="text-blue-100 max-w-xl mx-auto mb-8">
                {t.cta.subtitle}
              </p>
              <Link
                href="/login"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-white text-blue-700 font-semibold rounded-xl hover:bg-gray-100 transition-colors"
              >
                {t.cta.button}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ========== FOOTER ========== */}
      <footer className="border-t border-white/5 bg-[#070810]">
        <div className="max-w-7xl mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div className="md:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
                  <Building2 className="w-4.5 h-4.5 text-white" />
                </div>
                <span className="text-lg font-bold">
                  AEC <span className="text-blue-400">Nexus</span>
                </span>
              </div>
              <p className="text-sm text-gray-500 leading-relaxed">
                {t.footer.description}
              </p>
            </div>

            {/* Product */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                {t.footer.product}
              </h4>
              <ul className="space-y-2.5">
                {t.footer.productLinks.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                {t.footer.company}
              </h4>
              <ul className="space-y-2.5">
                {t.footer.companyLinks.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 mb-4">
                {t.footer.legal}
              </h4>
              <ul className="space-y-2.5">
                {t.footer.legalLinks.map((link) => (
                  <li key={link}>
                    <span className="text-sm text-gray-500 hover:text-white transition-colors cursor-pointer">
                      {link}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-600">{t.footer.copyright}</p>
            <p className="text-xs text-gray-600">{t.footer.madeIn}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
