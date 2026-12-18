import { useState, type MouseEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';

interface ProjectPreviewProps {
  project: Project;
  lang: Language;
  t: Translations['projects'];
  size?: 'spotlight' | 'featured' | 'standard' | 'modal';
}

interface RpgChoice {
  id: 'trapdoor' | 'shout' | 'dresser';
  outcome: 'death' | 'danger' | 'survive';
  label: { pt: string; en: string };
  output: { pt: string[]; en: string[] };
}

const RPG_INTRO: { pt: string[]; en: string[] } = {
  pt: [
    '> Sala 01 · Cela de pedra fria e úmida.',
    'Você achou uma pequena chave na palha. No canto, há uma cômoda antiga, um alçapão de pedra e passos lá fora.',
    'Um passo errado pode custar sua vida. O que você faz?',
  ],
  en: [
    '> Room 01 · Cold, damp stone cell.',
    'You found a small key in the straw. Nearby are an old dresser, a stone trapdoor, and footsteps outside.',
    'One wrong move could be fatal. What do you do?',
  ],
};

const RPG_CHOICES: RpgChoice[] = [
  {
    id: 'trapdoor',
    outcome: 'death',
    label: { pt: '1. Abrir o alçapão', en: '1. Open trapdoor' },
    output: {
      pt: [
        '> Você ergue o alçapão de pedra...',
        'Uma cobra mortal salta da escuridão antes que você consiga recuar!',
        '[FIM DE JOGO] Você não sobreviveu à masmorra.',
      ],
      en: [
        '> You pry open the stone trapdoor...',
        'A deadly snake strikes from the dark before you can pull back!',
        '[GAME OVER] You did not survive the dungeon.',
      ],
    },
  },
  {
    id: 'shout',
    outcome: 'danger',
    label: { pt: '2. Gritar por ajuda', en: '2. Shout for help' },
    output: {
      pt: [
        '> Seu grito ecoa pelo corredor de pedra...',
        'Um guarda armado destranca a cela e avança! Sem arma, sua chance de sobreviver é mínima.',
        '[PERIGO] Emboscada — melhor tentar outra saída.',
      ],
      en: [
        '> Your shout echoes down the stone corridor...',
        'An armed guard unlocks the cell and charges! Unarmed, your odds are grim.',
        '[DANGER] Ambush triggered — better try another path.',
      ],
    },
  },
  {
    id: 'dresser',
    outcome: 'survive',
    label: { pt: '3. Abrir a cômoda', en: '3. Open dresser' },
    output: {
      pt: [
        '> A pequena chave destrava a gaveta em silêncio.',
        'Lá dentro há um bilhete: "Não sou viva, mas cresço; a água me mata..."',
        '[SOBREVIVEU] Você achou o enigma que abre a porta de ferro!',
      ],
      en: [
        '> The small key silently unlocks the dresser drawer.',
        'Inside lies a note: "I am not alive, yet I grow; water kills me..."',
        '[SURVIVED] You found the riddle to unlock the iron door!',
      ],
    },
  },
];

interface ApiEndpoint {
  method: 'GET' | 'POST';
  path: string;
  status: string;
  auth: string;
  response: string;
}

const API_ENDPOINTS: Record<'api-social' | 'api-store', ApiEndpoint[]> = {
  'api-social': [
    {
      method: 'POST',
      path: '/api/auth/login',
      status: '200 OK',
      auth: 'JWT Issue',
      response: '{ "token": "eyJhbGciOiJIUzI1...", "expiresIn": "24h" }',
    },
    {
      method: 'GET',
      path: '/api/posts',
      status: '200 OK',
      auth: 'Bearer JWT',
      response: '{ "collection": "MongoDB", "docs": 14, "sortedBy": "createdAt" }',
    },
    {
      method: 'POST',
      path: '/api/usuarios',
      status: '201 Created',
      auth: 'Swagger Schema',
      response: '{ "status": "created", "role": "member", "validated": true }',
    },
  ],
  'api-store': [
    {
      method: 'GET',
      path: '/api/produtos',
      status: '200 OK',
      auth: 'MySQL Pool',
      response: '{ "engine": "MySQL", "rows": 28, "inStock": true }',
    },
    {
      method: 'POST',
      path: '/api/auth/login',
      status: '200 OK',
      auth: 'JWT Issue',
      response: '{ "token": "eyJhbGciOiJIUzI1...", "scope": "store:write" }',
    },
    {
      method: 'POST',
      path: '/api/pedidos',
      status: '201 Created',
      auth: 'Bearer JWT',
      response: '{ "orderId": 104, "integrity": "FK_VALID", "status": "confirmed" }',
    },
  ],
};

function stopClick(e: MouseEvent) {
  e.stopPropagation();
}

export function ProjectPreview({
  project,
  lang,
  t,
  size = 'standard',
}: ProjectPreviewProps) {
  const [activeView, setActiveView] = useState<'primary' | 'secondary'>('primary');
  const [rpgChoice, setRpgChoice] = useState<RpgChoice['id'] | null>(null);
  const [apiIndex, setApiIndex] = useState<number>(0);

  const heightClass =
    size === 'spotlight'
      ? 'h-64 sm:h-80 lg:h-[360px]'
      : size === 'modal'
        ? 'h-64 sm:h-80'
        : size === 'featured'
          ? 'h-60 sm:h-72'
          : 'h-52 sm:h-56';

  // 1. Interactive Terminal Specimen for C RPG (life-or-death decision from RPG.c)
  if (project.presentation === 'terminal') {
    const selectedChoice = rpgChoice
      ? (RPG_CHOICES.find((c) => c.id === rpgChoice) ?? null)
      : null;
    const lines = selectedChoice ? selectedChoice.output[lang] : RPG_INTRO[lang];

    const outcomeTone =
      selectedChoice?.outcome === 'death'
        ? 'font-semibold text-[#FDA4AF]'
        : selectedChoice?.outcome === 'danger'
          ? 'font-semibold text-amber-300'
          : selectedChoice?.outcome === 'survive'
            ? 'font-semibold text-emerald-300'
            : 'text-[#F5A3BC]';

    return (
      <div
        onClick={stopClick}
        className="relative flex h-full min-h-[290px] w-full flex-col justify-between bg-[#0D1627] p-4 text-[#E6EDF8] sm:min-h-[310px] sm:p-5"
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F080A2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#80BAF5]" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            <span className="ml-2 font-mono-tech text-[11px] text-[#9CC7F6]">
              RPG.c · terminal
            </span>
          </div>
          {selectedChoice && (
            <button
              type="button"
              onClick={() => setRpgChoice(null)}
              aria-label={lang === 'pt' ? 'Reiniciar escolha' : 'Reset choice'}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-white/15 bg-white/5 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300 transition-colors hover:border-[#80BAF5]/60 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{lang === 'pt' ? 'Tentar de novo' : 'Try again'}</span>
            </button>
          )}
        </div>

        {/* Live narrative area */}
        <div className="my-3.5 flex-1 space-y-2 font-mono-tech text-[11px] leading-relaxed break-words sm:text-xs">
          {lines.map((line, i) => (
            <p
              key={`${rpgChoice ?? 'intro'}-${i}`}
              className={
                i === 0
                  ? 'text-[#80BAF5]'
                  : i === lines.length - 1
                    ? outcomeTone
                    : 'text-slate-300'
              }
            >
              {line}
              {i === lines.length - 1 && (
                <span className="animate-cursor-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#F080A2]" />
              )}
            </p>
          ))}
        </div>

        {/* Spoiler-free life-or-death choices */}
        <div className="space-y-2 border-t border-white/10 pt-3">
          <p className="font-mono-tech text-[10px] text-slate-400">{t.interactiveHintRpg}</p>
          <div className="flex flex-wrap gap-1.5">
            {RPG_CHOICES.map((choice) => {
              const active = choice.id === rpgChoice;
              const activeStyle =
                choice.outcome === 'death'
                  ? 'border-[#FDA4AF] bg-[#FDA4AF]/15 text-[#FFE4E6]'
                  : choice.outcome === 'danger'
                    ? 'border-amber-300 bg-amber-300/15 text-amber-100'
                    : 'border-emerald-300 bg-emerald-300/15 text-emerald-100';

              return (
                <button
                  key={choice.id}
                  type="button"
                  onClick={() => setRpgChoice(choice.id)}
                  className={`cursor-pointer rounded-md border px-2.5 py-1 font-mono-tech text-[10px] font-medium transition-all ${
                    active
                      ? activeStyle
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-[#80BAF5]/60 hover:text-white'
                  }`}
                >
                  {choice.label[lang]}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // 2. Interactive REST API Contract Inspector
  if (project.presentation === 'api' && (project.preview === 'api-social' || project.preview === 'api-store')) {
    const endpoints = API_ENDPOINTS[project.preview];
    const activeEndpoint = endpoints[apiIndex] ?? endpoints[0];
    const isStore = project.preview === 'api-store';

    return (
      <div
        onClick={stopClick}
        className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden bg-[var(--bg-alt)] p-4 sm:p-5`}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent-blue)]">
            {isStore ? 'Swagger UI · MySQL' : 'Swagger UI · MongoDB'}
          </span>
          <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-rose-ink)]">
            {activeEndpoint.auth}
          </span>
        </div>

        {/* Clickable routes */}
        <div className="mt-2.5 space-y-1.5">
          {endpoints.map((ep, idx) => {
            const isSelected = idx === apiIndex;
            const isPost = ep.method === 'POST';
            return (
              <button
                key={ep.path}
                type="button"
                onClick={() => setApiIndex(idx)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-1.5 text-left font-mono-tech text-[11px] transition-all ${
                  isSelected
                    ? 'border-[var(--accent-blue)] bg-[var(--bg-surface)] shadow-xs'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]/55 opacity-80 hover:opacity-100'
                }`}
              >
                <span className="flex items-center gap-2 truncate">
                  <span
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${
                      isPost
                        ? 'bg-[var(--accent-rose-tint)] text-[var(--accent-rose-ink)]'
                        : 'bg-[var(--accent-blue-tint)] text-[var(--accent-blue-ink)]'
                    }`}
                  >
                    {ep.method}
                  </span>
                  <span className="truncate text-[var(--ink-primary)]">{ep.path}</span>
                </span>
                <span className="shrink-0 text-[10px] text-[var(--ink-muted)]">{ep.status}</span>
              </button>
            );
          })}
        </div>

        {/* Live response snippet */}
        <div className="mt-2.5 rounded-lg border border-[var(--border-subtle)] bg-[#0F1A2E] px-3 py-2 font-mono-tech text-[10px] text-[#CBE1FA]">
          <div className="mb-0.5 flex items-center justify-between text-[9px] text-slate-400">
            <span>{t.interactiveHintApi}</span>
            <span className="text-emerald-300">{activeEndpoint.status}</span>
          </div>
          <p className="truncate">{activeEndpoint.response}</p>
        </div>
      </div>
    );
  }

  // 3. Mobile Smartphone Frame for RoamMates
  if (project.presentation === 'mobile' && project.image) {
    const mobileContainerHeight =
      size === 'modal'
        ? 'h-[400px] sm:h-[440px]'
        : size === 'featured'
          ? 'h-[315px] sm:h-[345px]'
          : 'h-[290px] sm:h-[315px]';

    const screenHeight =
      size === 'modal' ? 'h-[330px] sm:h-[365px]' : 'h-[244px] sm:h-[272px]';

    return (
      <div
        className={`relative flex ${mobileContainerHeight} w-full flex-col items-center justify-between overflow-hidden bg-[var(--bg-alt)] px-5 pt-3.5 pb-4`}
      >
        {/* Subtle editorial radial highlight behind phone */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-60"
          style={{
            backgroundImage:
              'radial-gradient(circle at 50% 56%, var(--accent-blue-tint) 0%, transparent 68%)',
          }}
        />

        <div className="relative z-10 mb-2 flex w-full items-center justify-between">
          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
            Figma · Mobile Flow
          </span>
          <span className="rounded-full border border-[var(--accent-blue-border)] bg-[var(--bg-surface)] px-2 py-0.5 font-mono-tech text-[9px] text-[var(--accent-blue)]">
            iOS / Android
          </span>
        </div>

        {/* Realistic smartphone bezel locked to exact 312/678 aspect ratio (zero squishing/cropping) */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
          <div className="rounded-[1.5rem] border-[4px] border-[#18263E] bg-[#18263E] p-1 shadow-xl transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.03]">
            <div className="mx-auto mb-1 h-1 w-9 rounded-full bg-slate-600/80" />
            <div className={`${screenHeight} aspect-[312/678] overflow-hidden rounded-[1.15rem] bg-white`}>
              <img
                src={project.image}
                alt={project.title[lang]}
                loading="lazy"
                className="h-full w-full bg-white object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 4. Real Screenshot in Clean Browser Frame (full natural aspect-ratio integrity — zero cropping)
  if (project.image) {
    const hasSecondary = Boolean(project.secondaryImage);
    const activeSrc =
      hasSecondary && activeView === 'secondary' && project.secondaryImage
        ? project.secondaryImage
        : project.image;

    const domainLabel = project.links.live
      ? project.links.live.replace(/^https?:\/\//, '').replace(/\/$/, '')
      : project.links.figma
        ? 'figma.com/design'
        : project.formatLabel[lang];

    const isMvc = project.id === 'mvc-completo';

    const aspectClass =
      project.id === 'morary'
        ? 'aspect-[1512/721]'
        : project.id === 'infocast'
          ? 'aspect-[790/442]'
          : 'aspect-[16/10]';

    const canvasBg =
      project.id === 'infocast'
        ? 'bg-[#0B1528]'
        : project.id === 'tmdb-movies'
          ? 'bg-[#0A0A0A]'
          : isMvc
            ? 'bg-[#F3F6FA]'
            : 'bg-white';

    return (
      <div
        className={`relative flex w-full flex-col justify-center bg-[var(--bg-alt)] p-3 sm:p-4 ${
          size === 'spotlight' ? 'h-full' : ''
        }`}
      >
        <div className="overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs">
          {/* Minimal browser / showcase top bar */}
          <div className="flex min-w-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2">
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex shrink-0 items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[var(--accent-rose)]/75" />
                <span className="h-2 w-2 rounded-full bg-[var(--accent-blue)]/55" />
                <span className="h-2 w-2 rounded-full bg-[var(--border-strong)]" />
              </span>
              <span
                className={`truncate font-mono-tech text-[10px] text-[var(--ink-muted)] ${
                  hasSecondary ? 'hidden sm:inline' : ''
                }`}
              >
                {domainLabel}
              </span>
            </div>

            {hasSecondary && project.imageLabel && project.secondaryImageLabel && (
              <div
                onClick={stopClick}
                className="inline-flex max-w-full shrink-0 items-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface-soft)] p-0.5"
                role="group"
                aria-label={lang === 'pt' ? 'Alternar tela do projeto' : 'Switch project view'}
              >
                <button
                  type="button"
                  onClick={() => setActiveView('primary')}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all focus-visible:rounded-full ${
                    activeView === 'primary'
                      ? 'bg-[var(--btn-blue-bg)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {project.imageLabel[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveView('secondary')}
                  className={`cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-semibold transition-all focus-visible:rounded-full ${
                    activeView === 'secondary'
                      ? 'bg-[var(--btn-rose-bg)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {project.secondaryImageLabel[lang]}
                </button>
              </div>
            )}
          </div>

          {/* Live full-integrity screenshot viewport */}
          <div className={`relative w-full overflow-hidden ${aspectClass} ${canvasBg}`}>
            <img
              src={activeSrc}
              alt={project.title[lang]}
              loading="lazy"
              className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            />
            {isMvc && (
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-md border border-[var(--accent-blue-border)] bg-[var(--bg-surface)]/95 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-blue)] shadow-xs">
                Models · Views (EJS) · Controllers
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  // 5. Clean Architectural Specimen for Eventhub (no image file)
  return (
    <div
      className={`relative flex ${heightClass} w-full flex-col justify-between overflow-hidden bg-[var(--bg-alt)] p-4 sm:p-5`}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono-tech text-[11px] font-semibold text-[var(--accent-blue)]">
          Eventhub · Capacity Control
        </span>
        <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-rose-ink)]">
          18 / 20 {lang === 'pt' ? 'vagas' : 'seats'}
        </span>
      </div>

      <div className="my-auto space-y-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5 shadow-xs">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--ink-primary)]">
            {lang === 'pt' ? 'Workshop de Desenvolvimento Web' : 'Web Development Workshop'}
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--accent-blue)]">90%</span>
        </div>
        <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bg-alt)]">
          <div className="h-full w-[90%] rounded-full bg-[var(--accent-blue)] transition-all duration-500 group-hover:bg-[var(--accent-rose)]" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
          <span>{lang === 'pt' ? 'Validação de duplicidade ativa' : 'Duplicate sign-up guard'}</span>
          <span className="text-[var(--accent-blue)]">Auth · Node.js</span>
        </div>
      </div>
    </div>
  );
}
