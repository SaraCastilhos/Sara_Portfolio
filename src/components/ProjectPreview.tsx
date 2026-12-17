import type { PreviewVariant } from '../types';

interface ProjectPreviewProps {
  variant: PreviewVariant;
}

export function ProjectPreview({ variant }: ProjectPreviewProps) {
  switch (variant) {
    case 'inova':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#EFF5FB] via-[#FCFAFB] to-[#FBF0F4] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6DCF0] bg-white p-3 shadow-xs">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#5B89B5]" />
                <span className="font-mono-tech text-[10px] font-medium text-[#3F668C]">INOVA · RIASEC</span>
              </div>
              <span className="rounded-full bg-[#FBF0F4] px-2 py-0.5 text-[9px] font-semibold text-[#B2577A]">
                80 profissões
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-lg bg-[#EFF5FB] p-2">
                <div className="h-1.5 w-8 rounded bg-[#5B89B5]/60" />
                <div className="mt-1.5 h-1 w-10 rounded bg-[#5B89B5]/30" />
              </div>
              <div className="rounded-lg bg-[#FBF0F4] p-2">
                <div className="h-1.5 w-7 rounded bg-[#C96A8E]/70" />
                <div className="mt-1.5 h-1 w-9 rounded bg-[#C96A8E]/35" />
              </div>
              <div className="rounded-lg bg-[#FCFAFB] p-2 ring-1 ring-[#EAE6EC]">
                <div className="h-1.5 w-6 rounded bg-[#525568]/50" />
                <div className="mt-1.5 h-1 w-8 rounded bg-[#525568]/25" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'fhdod':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#EFF5FB] to-[#FCFAFB] p-4">
          <div className="grid h-full grid-cols-12 gap-2.5">
            <div className="col-span-4 flex flex-col items-center justify-center rounded-xl border border-[#C6DCF0] bg-white p-2">
              <div className="grid grid-cols-3 gap-1 rounded-md border border-[#EAE6EC] p-1.5">
                <span className="h-2 w-2 bg-[#1D1E26]" />
                <span className="h-2 w-2 bg-[#C6DCF0]" />
                <span className="h-2 w-2 bg-[#1D1E26]" />
                <span className="h-2 w-2 bg-[#C6DCF0]" />
                <span className="h-2 w-2 bg-[#C96A8E]" />
                <span className="h-2 w-2 bg-[#C6DCF0]" />
                <span className="h-2 w-2 bg-[#1D1E26]" />
                <span className="h-2 w-2 bg-[#C6DCF0]" />
                <span className="h-2 w-2 bg-[#1D1E26]" />
              </div>
              <span className="mt-1.5 font-mono-tech text-[9px] text-[#5B89B5]">QR Survey</span>
            </div>
            <div className="col-span-8 flex flex-col justify-between rounded-xl border border-[#EAE6EC] bg-white p-3">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] text-[#525568]">KPI &amp; QA Suite</span>
                <span className="rounded bg-[#E9F6EE] px-1.5 py-0.5 font-mono-tech text-[9px] font-medium text-[#2E7D52]">
                  tests pass
                </span>
              </div>
              <div className="flex items-end gap-1.5 pt-2">
                <span className="h-5 w-4 rounded-t bg-[#C6DCF0]" />
                <span className="h-8 w-4 rounded-t bg-[#5B89B5]/80" />
                <span className="h-6 w-4 rounded-t bg-[#ECC4D4]" />
                <span className="h-10 w-4 rounded-t bg-[#C96A8E]" />
                <span className="h-7 w-4 rounded-t bg-[#5B89B5]/60" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'movies':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#FBF0F4] to-[#EFF5FB] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#EAE6EC] bg-white p-3">
            <div className="flex items-center gap-2 rounded-lg border border-[#EAE6EC] bg-[#FCFAFB] px-2.5 py-1">
              <span className="h-2 w-2 rounded-full bg-[#C96A8E]" />
              <span className="h-1.5 w-24 rounded bg-[#D5D1DC]" />
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="h-12 rounded-md bg-gradient-to-b from-[#ECC4D4] to-[#FBF0F4]" />
              <div className="h-12 rounded-md bg-gradient-to-b from-[#C6DCF0] to-[#EFF5FB]" />
              <div className="h-12 rounded-md bg-gradient-to-b from-[#D7CBE6] to-[#F6F2FA]" />
              <div className="h-12 rounded-md bg-gradient-to-b from-[#ECC4D4] to-[#EFF5FB]" />
            </div>
          </div>
        </div>
      );

    case 'mvc':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-[#EFF5FB]/60 p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6DCF0] bg-white p-3">
            <div className="flex items-center justify-between border-b border-[#EAE6EC] pb-2">
              <span className="font-mono-tech text-[10px] font-medium text-[#3F668C]">Model · View · Controller</span>
              <span className="rounded bg-[#FBF0F4] px-1.5 py-0.5 font-mono-tech text-[9px] text-[#B2577A]">
                session
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center justify-between rounded bg-[#FCFAFB] px-2 py-1 ring-1 ring-[#EAE6EC]">
                <span className="h-1.5 w-20 rounded bg-[#525568]/45" />
                <span className="h-2 w-6 rounded bg-[#C6DCF0]" />
              </div>
              <div className="flex items-center justify-between rounded bg-[#FCFAFB] px-2 py-1 ring-1 ring-[#EAE6EC]">
                <span className="h-1.5 w-16 rounded bg-[#525568]/45" />
                <span className="h-2 w-6 rounded bg-[#ECC4D4]" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'eventhub':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#FCFAFB] to-[#EFF5FB] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#EAE6EC] bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] font-medium text-[#1D1E26]">Eventhub</span>
              <span className="rounded-full bg-[#EFF5FB] px-2 py-0.5 text-[9px] font-medium text-[#436D96]">
                12 / 20 vagas
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-lg border border-[#ECC4D4] bg-[#FBF0F4]/60 p-2">
                <div className="h-1.5 w-12 rounded bg-[#C96A8E]/70" />
                <div className="mt-1.5 h-1 w-16 rounded bg-[#C96A8E]/30" />
              </div>
              <div className="rounded-lg border border-[#C6DCF0] bg-[#EFF5FB]/60 p-2">
                <div className="h-1.5 w-10 rounded bg-[#5B89B5]/70" />
                <div className="mt-1.5 h-1 w-14 rounded bg-[#5B89B5]/30" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'rpg':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-[#21232E] p-4 text-[#E6E8F0]">
          <div className="flex items-center gap-1.5 pb-2">
            <span className="h-2 w-2 rounded-full bg-[#E598B2]" />
            <span className="h-2 w-2 rounded-full bg-[#9CC2E5]" />
            <span className="h-2 w-2 rounded-full bg-[#7B7F94]" />
            <span className="ml-2 font-mono-tech text-[10px] text-[#9CC2E5]">masmorra.c</span>
          </div>
          <div className="font-mono-tech space-y-1 text-[10px] leading-relaxed">
            <p className="text-[#9CC2E5]">&gt; Sala 03: Portão antigo trancado</p>
            <p className="text-[#C7CAD6]">[Inventário]: Chave de Ferro, Pergaminho</p>
            <p className="text-[#E598B2]">&gt; Resolver enigma? (s/n)_</p>
          </div>
        </div>
      );

    case 'api-social':
    case 'api-store': {
      const isStore = variant === 'api-store';
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-[#FCFAFB] p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#EAE6EC] bg-white p-3 font-mono-tech text-[10px]">
            <div className="flex items-center justify-between">
              <span className="text-[#525568]">
                {isStore ? 'Swagger · MySQL API' : 'Swagger · MongoDB API'}
              </span>
              <span className="rounded bg-[#EFF5FB] px-1.5 py-0.5 text-[9px] text-[#436D96]">JWT</span>
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 rounded bg-[#EFF5FB]/60 px-2 py-1">
                <span className="font-semibold text-[#436D96]">GET</span>
                <span className="text-[#525568]">{isStore ? '/api/produtos' : '/api/posts'}</span>
              </div>
              <div className="flex items-center gap-2 rounded bg-[#FBF0F4]/70 px-2 py-1">
                <span className="font-semibold text-[#B2577A]">POST</span>
                <span className="text-[#525568]">{isStore ? '/api/auth/login' : '/api/usuarios'}</span>
              </div>
            </div>
          </div>
        </div>
      );
    }

    case 'morary':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#FBF0F4] via-[#FCFAFB] to-[#EFF5FB] p-4">
          <div className="flex h-full items-center justify-between gap-3 rounded-xl border border-[#ECC4D4] bg-white p-3">
            <div className="space-y-2">
              <span className="inline-block rounded-full bg-[#FBF0F4] px-2 py-0.5 text-[9px] font-semibold text-[#B2577A]">
                Morary · Extensão
              </span>
              <div className="h-2 w-28 rounded bg-[#1D1E26]/80" />
              <div className="h-1.5 w-24 rounded bg-[#7B7F94]/40" />
              <div className="h-4 w-16 rounded-full bg-[#C96A8E]/80" />
            </div>
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-[#C6DCF0] bg-[#EFF5FB]">
              <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-[#ECC4D4] to-[#C6DCF0]" />
            </div>
          </div>
        </div>
      );

    case 'roammates':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-gradient-to-br from-[#EFF5FB] to-[#FBF0F4] p-4">
          <div className="flex h-full items-center justify-center gap-3">
            <div className="h-24 w-14 rounded-xl border border-[#C6DCF0] bg-white p-1.5 shadow-xs">
              <div className="h-8 rounded-md bg-gradient-to-br from-[#9CC2E5] to-[#C6DCF0]" />
              <div className="mt-1.5 h-1.5 w-8 rounded bg-[#1D1E26]/60" />
              <div className="mt-1 h-1 w-10 rounded bg-[#7B7F94]/40" />
            </div>
            <div className="h-24 w-14 -translate-y-1 rounded-xl border border-[#ECC4D4] bg-white p-1.5 shadow-xs">
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-[#ECC4D4]" />
                <span className="h-1.5 w-6 rounded bg-[#525568]/60" />
              </div>
              <div className="mt-2 h-6 rounded bg-[#FBF0F4]" />
              <div className="mt-1.5 h-4 rounded bg-[#EFF5FB]" />
            </div>
            <div className="h-24 w-14 rounded-xl border border-[#EAE6EC] bg-white p-1.5 shadow-xs">
              <div className="h-10 rounded-md bg-gradient-to-tr from-[#ECC4D4]/70 to-[#EFF5FB]" />
              <div className="mt-2 h-1.5 w-9 rounded bg-[#5B89B5]/60" />
            </div>
          </div>
        </div>
      );

    case 'infocast':
      return (
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-[#1E2438] p-4 text-white">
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
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F4D06F] text-xs font-bold text-[#1E2438]">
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
        <div className="relative h-44 w-full overflow-hidden border-b border-[#EAE6EC] bg-[#EFF5FB]/70 p-4">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#C6DCF0] bg-white p-3">
            <div className="flex items-center justify-between">
              <span className="font-mono-tech text-[10px] text-[#436D96]">16+ telas · Figma</span>
              <span className="rounded bg-[#FBF0F4] px-1.5 py-0.5 text-[9px] font-medium text-[#B2577A]">
                Conceito
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-11 rounded border border-[#C6DCF0] bg-[#EFF5FB]/60" />
              <div className="h-11 rounded border border-[#C6DCF0] bg-[#FCFAFB]" />
              <div className="h-11 rounded border border-[#C6DCF0] bg-[#EFF5FB]/60" />
            </div>
          </div>
        </div>
      );
  }
}
