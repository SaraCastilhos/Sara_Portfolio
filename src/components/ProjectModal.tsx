import { useEffect } from 'react';
import { ArrowUpRight, CheckCircle2, Figma, Github, X } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';

interface ProjectModalProps {
  project: Project | null;
  lang: Language;
  t: Translations['projects'];
  onClose: () => void;
}

export function ProjectModal({ project, lang, t, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1E26]/45 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#EAE6EC] bg-white p-6 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#B8D1EA] pb-4">
          <div>
            {project.badge && (
              <span className="mb-2 inline-block rounded-full border border-[#B8D1EA] bg-[#E6F0FA] px-2.5 py-0.5 text-xs font-semibold text-[#1E4E8C]">
                {project.badge[lang]}
              </span>
            )}
            <h3 id="project-modal-title" className="font-serif-display text-2xl font-medium text-[#132238]">
              {project.title[lang]}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#EAE6EC] bg-[#FCFAFB] text-[#525568] transition-colors hover:border-[#ECC4D4] hover:bg-[#FBF0F4] hover:text-[#1D1E26]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm leading-relaxed text-[#525568]">
          {project.image && (
            <div
              className={`overflow-hidden rounded-xl border border-[#EAE6EC] ${
                project.imageFit === 'contain' ? 'bg-[#EFF5FB]/60 p-4' : 'bg-[#FCFAFB]'
              }`}
            >
              <img
                src={project.image}
                alt={project.title[lang]}
                className={`max-h-72 w-full ${
                  project.imageFit === 'contain' ? 'object-contain' : 'object-cover object-top'
                }`}
              />
            </div>
          )}

          {project.note && (
            <div className="rounded-xl border border-[#C6DCF0] bg-[#EFF5FB] p-3.5 text-xs font-medium text-[#325477]">
              {project.note[lang]}
            </div>
          )}

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1E4E8C]">
              {t.modal.context}
            </h4>
            <p className="mt-1.5 text-[#132238]">{project.context[lang]}</p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#1E4E8C]">
              {t.modal.whatWasBuilt}
            </h4>
            <p className="mt-1.5 text-[#3E526A]">{project.whatWasBuilt[lang]}</p>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#3B82C4]">
              {t.modal.highlights}
            </h4>
            <ul className="mt-2 space-y-2">
              {project.highlights[lang].map((point) => (
                <li key={point} className="flex items-start gap-2 text-[#132238]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#3B82C4]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#5B89B5]">
              {t.modal.stack}
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-tech rounded-md border border-[#EAE6EC] bg-[#FCFAFB] px-2.5 py-1 text-xs text-[#1D1E26]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="border-t border-[#EAE6EC] pt-4">
            <h4 className="font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#7B7F94]">
              {t.modal.links}
            </h4>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E4E8C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#173D6E]"
                >
                  {t.liveBtn}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              )}
              {project.links.github && (
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#EAE6EC] bg-white px-4 py-2 text-xs font-semibold text-[#1D1E26] transition-colors hover:border-[#C6DCF0] hover:bg-[#EFF5FB]"
                >
                  <Github className="h-3.5 w-3.5" />
                  {t.codeBtn}
                </a>
              )}
              {project.links.figma && (
                <a
                  href={project.links.figma}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C6DCF0] bg-[#EFF5FB] px-4 py-2 text-xs font-semibold text-[#325477] transition-colors hover:border-[#5B89B5]"
                >
                  <Figma className="h-3.5 w-3.5" />
                  {t.figmaBtn}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
