import type { PreviewVariant } from '../types';

interface ProjectPreviewProps {
  variant: PreviewVariant;
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  switch (variant) {
    case 'inova':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-blue)]" />
                <span className="font-mono-tech text-[10px] font-medium text-[var(--accent-blue)]">
                  INOVA · RIASEC
                </span>
              </div>
              <span className="rounded-full bg-[var(--accent-rose-tint)] px-2 py-0.5 text-[9px] font-semibold text-[var(--accent-rose-ink)]">
                80 profissões
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[var(--accent-blue-tint)] p-2">
                <div className="h-1.5 w-8 rounded bg-[var(--accent-blue)]/65" />
                <div className="mt-1.5 h-1 w-10 rounded bg-[var(--accent-blue)]/35" />
              </div>
              <div className="rounded-lg bg-[var(--accent-rose-tint)] p-2">
                <div className="h-1.5 w-7 rounded bg-[var(--accent-rose)]/70" />
                <div className="mt-1.5 h-1 w-9 rounded bg-[var(--accent-rose)]/35" />
              </div>
              <div className="rounded-lg bg-[var(--bg-surface-soft)] p-2 ring-1 ring-[var(--border-subtle)]">
                <div className="h-1.5 w-6 rounded bg-[var(--ink-secondary)]/50" />
                <div className="mt-1.5 h-1 w-8 rounded bg-[var(--ink-secondary)]/25" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'fhdod':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-4 flex flex-col items-center justify-center rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-2">
              <div className="grid grid-cols-3 gap-1 rounded-md border border-[var(--border-subtle)] p-1.5">
                <span className="h-2 w-2 bg-[var(--ink-primary)]" />
                <span className="h-2 w-2 bg-[var(--accent-blue-border)]" />
                <span className="h-2 w-2 bg-[var(--ink-primary)]" />
                <span className="h-2 w-2 bg-[var(--accent-blue-border)]" />
                <span className="h-2 w-2 bg-[var(--accent-rose)]" />
                <span className="h-2 w-2 bg-[var(--accent-blue-border)]" />
                <span className="h-2 w-2 bg-[var(--ink-primary)]" />
                <span className="h-2 w-2 bg-[var(--accent-blue-border)]" />
                <span className="h-2 w-2 bg-[var(--ink-primary)]" />
              </div>
              <span className="mt-1.5 font-mono-tech text-[9px] text-[var(--accent-blue)]">QR Survey</span>
            </div>
            <div className="col-span-8 flex flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-[var(--ink-secondary)]">KPI &amp; QA Suite</span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono-tech text-[9px] font-medium text-emerald-600 dark:text-emerald-300">
                  tests pass
                </span>
              </div>
              <div className="flex items-end gap-1.5 pt-2">
                <span className="h-5 w-4 origin-bottom rounded-t bg-[var(--accent-blue-border)] transition-transform duration-300 group-hover:scale-y-115" />
                <span className="h-8 w-4 origin-bottom rounded-t bg-[var(--accent-blue)]/80 transition-transform duration-300 delay-75 group-hover:scale-y-110" />
                <span className="h-6 w-4 origin-bottom rounded-t bg-[var(--accent-rose-border)] transition-transform duration-300 delay-100 group-hover:scale-y-125" />
                <span className="h-10 w-4 origin-bottom rounded-t bg-[var(--accent-rose)] transition-transform duration-300 delay-150 group-hover:scale-y-105" />
                <span className="h-7 w-4 origin-bottom rounded-t bg-[var(--accent-blue)]/60 transition-transform duration-300 delay-200 group-hover:scale-y-120" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'movies':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] px-2.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[var(--accent-rose)]" />
              <span className="h-1.5 w-24 rounded bg-[var(--ink-muted)]/40" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-14 rounded-md bg-[var(--accent-rose-tint)] ring-1 ring-[var(--accent-rose-border)]" />
              <div className="h-14 rounded-md bg-[var(--accent-blue-tint)] ring-1 ring-[var(--accent-blue-border)]" />
              <div className="h-14 rounded-md bg-[var(--bg-surface-soft)] ring-1 ring-[var(--border-subtle)]" />
              <div className="h-14 rounded-md bg-[var(--accent-rose-tint)] ring-1 ring-[var(--accent-rose-border)]" />
            </div>
          </div>
        </div>
      );

    case 'mvc':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2">
              <span className="font-mono-tech text-[10px] font-medium text-[var(--accent-blue)]">
                Model · View · Controller
              </span>
              <span className="rounded bg-[var(--accent-rose-tint)] px-1.5 py-0.5 font-mono-tech text-[9px] text-[var(--accent-rose-ink)]">
                session
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded bg-[var(--bg-surface-soft)] px-2 py-1.5 ring-1 ring-[var(--border-subtle)]">
                <span className="h-1.5 w-20 rounded bg-[var(--ink-secondary)]/45" />
                <span className="h-2 w-6 rounded bg-[var(--accent-blue-border)]" />
              </div>
              <div className="flex items-center justify-between rounded bg-[var(--bg-surface-soft)] px-2 py-1.5 ring-1 ring-[var(--border-subtle)]">
                <span className="h-1.5 w-16 rounded bg-[var(--ink-secondary)]/45" />
                <span className="h-2 w-6 rounded bg-[var(--accent-rose-border)]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'eventhub':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-medium text-[var(--ink-primary)]">Eventhub</span>
              <span className="rounded-full bg-[var(--accent-blue-tint)] px-2 py-0.5 text-[9px] font-medium text-[var(--accent-blue-ink)]">
                12 / 20 vagas
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] p-2">
                <div className="h-1.5 w-12 rounded bg-[var(--accent-rose)]/75" />
                <div className="mt-1.5 h-1 w-16 rounded bg-[var(--accent-rose)]/35" />
              </div>
              <div className="rounded-lg border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] p-2">
                <div className="h-1.5 w-10 rounded bg-[var(--accent-blue)]/75" />
                <div className="mt-1.5 h-1 w-14 rounded bg-[var(--accent-blue)]/35" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'rpg':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#141B2B] p-4 text-[#E6E8F0]">
          <div className="flex items-center gap-1.5 pb-2">
            <span className="h-2 w-2 rounded-full bg-[#ED82A4]" />
            <span className="h-2 w-2 rounded-full bg-[#7DB5F0]" />
            <span className="h-2 w-2 rounded-full bg-[#64748B]" />
            <span className="ml-2 font-mono-tech text-[10px] text-[#7DB5F0]">masmorra.c</span>
          </div>
          <div className="font-mono-tech space-y-1.5 text-[10px] leading-relaxed">
            <p className="text-[#7DB5F0]">&gt; Sala 03: Portão antigo trancado</p>
            <p className="text-[#C7D2E3]">[Inventário]: Chave de Ferro, Pergaminho</p>
            <p className="text-[#ED82A4]">
              &gt; Resolver enigma? (s/n)
              <span className="animate-cursor-blink ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-[#ED82A4]" />
            </p>
          </div>
        </div>
      );

    case 'api-social':
    case 'api-store': {
      const isStore = variant === 'api-store';
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3 font-mono-tech text-[10px]">
            <div className="flex items-center justify-between">
              <span className="text-[var(--ink-secondary)]">
                {isStore ? 'Swagger · MySQL API' : 'Swagger · MongoDB API'}
              </span>
              <span className="rounded bg-[var(--accent-blue-tint)] px-1.5 py-0.5 text-[9px] text-[var(--accent-blue-ink)]">
                JWT
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 rounded bg-[var(--accent-blue-tint)] px-2 py-1">
                <span className="font-semibold text-[var(--accent-blue)]">GET</span>
                <span className="text-[var(--ink-secondary)]">
                  {isStore ? '/api/produtos' : '/api/posts'}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[var(--accent-rose-tint)] px-2 py-1">
                <span className="font-semibold text-[var(--accent-rose)]">POST</span>
                <span className="text-[var(--ink-secondary)]">
                  {isStore ? '/api/auth/login' : '/api/usuarios'}
                </span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'morary':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full items-center justify-between gap-3 rounded-xl border border-[var(--accent-rose-border)] bg-[var(--bg-surface)] p-3">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[var(--accent-rose-tint)] px-2 py-0.5 text-[9px] font-semibold text-[var(--accent-rose-ink)]">
                Morary · Extensão
              </span>
              <div className="h-2 w-28 rounded bg-[var(--ink-primary)]/75" />
              <div className="h-1.5 w-24 rounded bg-[var(--ink-muted)]/45" />
              <div className="h-4 w-16 rounded-full bg-[var(--accent-rose)]/85" />
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)] transition-transform duration-300 group-hover:scale-105">
              <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[var(--accent-rose)]/70 to-[var(--accent-blue)]/70 transition-transform duration-300 group-hover:scale-110" />
            </div>
          </div>
        </div>
      );

    case 'roammates':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full items-center justify-center gap-3">
            <div className="h-28 w-16 rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-1.5 shadow-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:-rotate-2">
              <div className="h-9 rounded-md bg-[var(--accent-blue-tint)]" />
              <div className="mt-2 h-1.5 w-9 rounded bg-[var(--ink-primary)]/60" />
              <div className="mt-1 h-1 w-11 rounded bg-[var(--ink-muted)]/40" />
            </div>
            <div className="h-28 w-16 -translate-y-1 rounded-xl border border-[var(--accent-rose-border)] bg-[var(--bg-surface)] p-1.5 shadow-xs transition-transform duration-300 group-hover:-translate-y-2.5">
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-[var(--accent-rose)]/70" />
                <span className="h-1.5 w-7 rounded bg-[var(--ink-secondary)]/60" />
              </div>
              <div className="mt-2 h-7 rounded bg-[var(--accent-rose-tint)]" />
              <div className="mt-1.5 h-5 rounded bg-[var(--accent-blue-tint)]" />
            </div>
            <div className="h-28 w-16 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1.5 shadow-xs transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-2">
              <div className="h-11 rounded-md bg-[var(--accent-blue-tint)]" />
              <div className="mt-2 h-1.5 w-10 rounded bg-[var(--accent-blue)]/65" />
            </div>
          </div>
        </div>
      );

    case 'infocast':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#161F33] p-4 text-white">
          <div className="flex h-full flex-col justify-between rounded-xl border border-white/15 bg-white/5 p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-semibold tracking-wide text-[#F4D06F]">
                InfoCast · UI
              </span>
              <span className="rounded-full bg-[#F4D06F]/20 px-2 py-0.5 text-[9px] text-[#F4D06F]">
                Podcast
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4D06F] text-xs font-bold text-[#161F33] transition-transform duration-300 group-hover:scale-110">
                ▶
              </div>
              <div className="flex-1 space-y-1.5">
                <div className="h-2 w-28 rounded bg-white/80" />
                <div className="h-1.5 w-20 rounded bg-white/40" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'vidracaria':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-alt)] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-[var(--accent-blue)]">
                Protótipo · Figma
              </span>
              <span className="rounded bg-[var(--accent-rose-tint)] px-1.5 py-0.5 text-[9px] font-medium text-[var(--accent-rose-ink)]">
                Acadêmico
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-14 rounded border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)]" />
              <div className="h-14 rounded border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]" />
              <div className="h-14 rounded border border-[var(--accent-blue-border)] bg-[var(--accent-blue-tint)]" />
            </div>
          </div>
        </div>
      );
  }
}
