import { useState, type MouseEvent } from 'react';
import { RotateCcw } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';

interface ProjectPreviewProps {
  project: Project;
  lang: Language;
  t: Translations['projects'];
  size?: 'spotlight' | 'featured' | 'standard' | 'modal';
  instanceId?: string;
  surface?: 'default' | 'stage';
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

const SNAPPY_SPRING = { type: 'spring' as const, stiffness: 480, damping: 35 };

function stopClick(e: MouseEvent) {
  e.stopPropagation();
}

export function ProjectPreview({
  project,
  lang,
  t,
  size = 'standard',
  instanceId = 'card',
  surface = 'default',
}: ProjectPreviewProps) {
  const isStage = surface === 'stage';
  const [activeView, setActiveView] = useState<'primary' | 'secondary'>('primary');
  const [rpgChoice, setRpgChoice] = useState<RpgChoice['id'] | null>(null);
  const [apiIndex, setApiIndex] = useState<number>(0);

  const heightClass =
    size === 'spotlight'
      ? 'h-64 sm:h-80 lg:h-full lg:min-h-[360px]'
      : size === 'modal'
        ? 'h-64 sm:h-80'
        : size === 'featured'
          ? 'h-[310px] sm:h-[325px]'
          : 'h-56 sm:h-60';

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

    const statusDotColor =
      selectedChoice?.outcome === 'death'
        ? 'bg-[#FDA4AF]'
        : selectedChoice?.outcome === 'danger'
          ? 'bg-amber-300'
          : selectedChoice?.outcome === 'survive'
            ? 'bg-emerald-300'
            : 'bg-[#7FB8F2]';

    return (
      <div
        onClick={stopClick}
        className={`relative flex ${
          size === 'spotlight'
            ? 'h-full min-h-[340px] lg:min-h-0'
            : size === 'featured'
              ? 'h-[310px] sm:h-[325px]'
              : 'h-full min-h-[290px] sm:min-h-[310px]'
        } w-full flex-col justify-between bg-[#0B1526] p-4 text-[#E6EDF8] sm:p-5`}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#F27EA0]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7FB8F2]" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
            <span className="ml-2 inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#A5CEF7]">
              <span className={`h-1.5 w-1.5 rounded-full ${statusDotColor}`} />
              RPG.c · terminal
            </span>
          </div>
          {selectedChoice && (
            <button
              type="button"
              onClick={() => setRpgChoice(null)}
              aria-label={lang === 'pt' ? 'Reiniciar escolha' : 'Reset choice'}
              className="inline-flex cursor-pointer items-center gap-1 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono-tech text-[10px] text-slate-300 transition-colors hover:border-[#7FB8F2]/60 hover:text-white"
            >
              <RotateCcw className="h-3 w-3" />
              <span>{lang === 'pt' ? 'Reiniciar' : 'Reset'}</span>
            </button>
          )}
        </div>

        {/* Live narrative area with custom slim dark scrollbar */}
        <div className="terminal-scroll my-3 flex-1 overflow-y-auto pr-1 font-mono-tech text-[11px] leading-relaxed break-words sm:text-xs">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${rpgChoice ?? 'intro'}-${lang}`}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="space-y-2"
            >
              {lines.map((line, i) => (
                <p
                  key={`${i}-${line}`}
                  className={
                    i === 0
                      ? 'text-[#7FB8F2]'
                      : i === lines.length - 1
                        ? outcomeTone
                        : 'text-slate-300'
                  }
                >
                  {line}
                  {i === lines.length - 1 && (
                    <span className="animate-cursor-blink ml-1 inline-block h-3 w-1.5 translate-y-0.5 bg-[#F27EA0]" />
                  )}
                </p>
              ))}
            </motion.div>
          </AnimatePresence>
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
                  className={`cursor-pointer rounded border px-2.5 py-1 font-mono-tech text-[10px] font-medium transition-colors ${
                    active
                      ? activeStyle
                      : 'border-white/15 bg-white/5 text-slate-300 hover:border-[#7FB8F2]/60 hover:text-white'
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
  if (
    project.presentation === 'api' &&
    (project.preview === 'api-social' || project.preview === 'api-store')
  ) {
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
        <div className="my-auto space-y-1.5 py-2">
          {endpoints.map((ep, idx) => {
            const isSelected = idx === apiIndex;
            const isPost = ep.method === 'POST';
            return (
              <button
                key={ep.path}
                type="button"
                onClick={() => setApiIndex(idx)}
                className={`flex w-full cursor-pointer items-center justify-between rounded-lg border px-2.5 py-2 text-left font-mono-tech text-[11px] transition-colors ${
                  isSelected
                    ? 'border-[var(--accent-blue)] bg-[var(--bg-surface)]'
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
                <span className="shrink-0 text-[10px] text-[var(--ink-muted)] tabular-nums">
                  {ep.status}
                </span>
              </button>
            );
          })}
        </div>

        {/* Live response snippet */}
        <div className="rounded-lg border border-[var(--border-subtle)] bg-[#0B1526] px-3 py-2 font-mono-tech text-[10px] text-[#CBE1FA]">
          <div className="mb-0.5 flex items-center justify-between text-[9px] text-slate-400">
            <span>{t.interactiveHintApi}</span>
            <span className="text-emerald-300 tabular-nums">{activeEndpoint.status}</span>
          </div>
          <AnimatePresence mode="wait">
            <motion.p
              key={`${project.preview}-${apiIndex}`}
              initial={{ opacity: 0, y: 2 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -2 }}
              transition={{ duration: 0.16 }}
              className="truncate"
            >
              {activeEndpoint.response}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // 3. Mobile Smartphone Frame for RoamMates — clean header band with ZERO bezel overlap
  if (project.presentation === 'mobile' && project.image) {
    const mobileContainerHeight =
      size === 'modal'
        ? 'h-[400px] sm:h-[440px]'
        : size === 'spotlight'
          ? 'h-full min-h-[340px] lg:min-h-0'
          : size === 'featured'
            ? 'h-[310px] sm:h-[325px]'
            : 'h-[285px] sm:h-[305px]';

    const screenHeight =
      size === 'modal'
        ? 'h-[310px] sm:h-[345px]'
        : size === 'spotlight'
          ? 'h-[295px] sm:h-[330px] lg:h-[395px]'
          : 'h-[222px] sm:h-[236px]';

    return (
      <div
        className={`relative flex ${mobileContainerHeight} w-full flex-col justify-between overflow-hidden px-4 pt-3.5 pb-4 sm:px-5 ${
          isStage ? 'bg-[#0F1E36]' : 'bg-[var(--bg-alt)]'
        }`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-65"
          style={{
            backgroundImage: isStage
              ? 'radial-gradient(circle at 50% 60%, rgba(127, 184, 242, 0.16) 0%, transparent 66%)'
              : 'radial-gradient(circle at 50% 60%, var(--accent-blue-tint) 0%, transparent 66%)',
          }}
        />

        {/* Dedicated non-overlapping top metadata row */}
        <div className="relative z-10 flex w-full shrink-0 items-center justify-between gap-2 pb-2">
          <span
            className={`font-mono-tech text-[10px] uppercase tracking-[0.08em] ${
              isStage ? 'text-[#9BB0CB]' : 'text-[var(--ink-muted)]'
            }`}
          >
            Figma · Mobile Flow
          </span>
          <span
            className={`shrink-0 rounded-full border px-2 py-0.5 font-mono-tech text-[9px] ${
              isStage
                ? 'border-[#7FB8F2]/30 bg-[#7FB8F2]/12 text-[#A5CEF7]'
                : 'border-[var(--accent-blue-border)] bg-[var(--bg-surface)] text-[var(--accent-blue)]'
            }`}
          >
            iOS / Android
          </span>
        </div>

        {/* Realistic smartphone bezel locked to exact 312/678 aspect ratio */}
        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center">
          <div className="rounded-[1.45rem] border-[4px] border-[#132238] bg-[#132238] p-1 shadow-lg transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.025]">
            <div className="mx-auto mb-1 h-1 w-8 rounded-full bg-slate-600/80" />
            <div className={`${screenHeight} aspect-[312/678] overflow-hidden rounded-[1.1rem] bg-white`}>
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

  // 4. Real Screenshot in Clean Browser Frame (full natural aspect-ratio integrity)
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
    const isFeaturedCard = size === 'featured';

    const aspectClass = isFeaturedCard
      ? 'h-[246px] sm:h-[260px]'
      : project.id === 'morary'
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

    const pillLayoutId = `fhdod-view-pill-${instanceId}-${project.id}`;

    return (
      <div
        className={`relative flex w-full flex-col justify-center p-4 sm:p-5 ${
          isStage ? 'bg-[#0F1E36]' : 'bg-[var(--bg-surface-soft)]'
        } ${
          size === 'spotlight'
            ? 'h-full min-h-[340px] lg:min-h-0'
            : isFeaturedCard
              ? 'h-[310px] sm:h-[325px]'
              : ''
        }`}
      >
        <div
          className={`overflow-hidden rounded-lg border ${
            isStage ? 'border-white/12 bg-[#132238]' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
          }`}
        >
          {/* Minimal browser top bar */}
          <div
            className={`flex min-w-0 flex-wrap items-center justify-between gap-2 border-b px-3 py-2 ${
              isStage ? 'border-white/10 bg-[#0D1A2E]' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2">
              <span className="flex shrink-0 items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#F47A9E]/80" />
                <span className="h-2 w-2 rounded-full bg-[#7FB8F2]/65" />
                <span className={`h-2 w-2 rounded-full ${isStage ? 'bg-white/20' : 'bg-[var(--border-strong)]'}`} />
              </span>
              <span
                className={`truncate font-mono-tech text-[10px] ${
                  isStage ? 'text-[#9BB0CB]' : 'text-[var(--ink-muted)]'
                } ${hasSecondary ? 'hidden sm:inline' : ''}`}
              >
                {domainLabel}
              </span>
            </div>

            {hasSecondary && project.imageLabel && project.secondaryImageLabel && (
              <div
                onClick={stopClick}
                className={`relative inline-flex max-w-full shrink-0 items-center rounded-full border p-0.5 ${
                  isStage ? 'border-white/14 bg-white/5' : 'border-[var(--border-subtle)] bg-[var(--bg-surface-soft)]'
                }`}
                role="group"
                aria-label={lang === 'pt' ? 'Alternar tela do projeto' : 'Switch project view'}
              >
                {(
                  [
                    {
                      id: 'primary',
                      label: project.imageLabel[lang],
                      activeClass: isStage ? 'bg-[#275E9E]' : 'bg-[var(--btn-blue-bg)]',
                    },
                    {
                      id: 'secondary',
                      label: project.secondaryImageLabel[lang],
                      activeClass: isStage ? 'bg-[#CE4870]' : 'bg-[var(--btn-rose-bg)]',
                    },
                  ] as const
                ).map((option) => {
                  const isActive = activeView === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setActiveView(option.id)}
                      className={`relative cursor-pointer rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition-colors ${
                        isActive
                          ? 'text-white'
                          : isStage
                            ? 'text-[#A9B8CE] hover:text-white'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId={pillLayoutId}
                          transition={SNAPPY_SPRING}
                          className={`absolute inset-0 rounded-full ${option.activeClass}`}
                        />
                      )}
                      <span className="relative z-10">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Live full-integrity screenshot viewport */}
          <div
            className={`project-aperture relative w-full overflow-hidden ${aspectClass} ${
              size === 'spotlight' ? 'max-h-[410px]' : ''
            } ${canvasBg}`}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={activeSrc}
                src={activeSrc}
                alt={project.title[lang]}
                loading="lazy"
                initial={{ opacity: hasSecondary ? 0.35 : 1 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0.35 }}
                transition={{ duration: 0.2 }}
                className="project-aperture-img h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.018]"
              />
            </AnimatePresence>
            {isMvc && (
              <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded border border-[var(--accent-blue-border)] bg-[var(--bg-surface)]/95 px-2 py-0.5 font-mono-tech text-[10px] font-medium text-[var(--accent-blue)]">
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
        <span className="rounded-full border border-[var(--accent-rose-border)] bg-[var(--accent-rose-tint)] px-2.5 py-0.5 font-mono-tech text-[10px] font-semibold text-[var(--accent-rose-ink)] tabular-nums">
          18 / 20 {lang === 'pt' ? 'vagas' : 'seats'}
        </span>
      </div>

      <div className="my-auto space-y-2.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-3.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--ink-primary)]">
            {lang === 'pt' ? 'Workshop de Desenvolvimento Web' : 'Web Development Workshop'}
          </span>
          <span className="font-mono-tech text-[10px] text-[var(--accent-blue)] tabular-nums">
            90%
          </span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--bg-alt)]">
          <div className="h-full w-[90%] rounded-full bg-[var(--accent-blue)] transition-colors duration-300 group-hover:bg-[var(--accent-rose)]" />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono-tech text-[10px] text-[var(--ink-muted)]">
          <span>{lang === 'pt' ? 'Validação de duplicidade ativa' : 'Duplicate sign-up guard'}</span>
          <span className="text-[var(--accent-blue)]">Auth · Node.js</span>
        </div>
      </div>
    </div>
  );
}
