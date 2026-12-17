import { ArrowUpRight, Figma, Github, Info } from 'lucide-react';
import type { Translations } from '../i18n/translations';
import type { Language, Project } from '../types';
import { ProjectPreview } from './ProjectPreview';

interface ProjectCardProps {
  project: Project;
  lang: Language;
  t: Translations['projects'];
  onOpenDetails: (project: Project) => void;
}

export function ProjectCard({ project, lang, t, onOpenDetails }: ProjectCardProps) {
  return (
    <article
      className={`card-lift group flex h-full flex-col overflow-hidden rounded-2xl border bg-white ${
        project.featured ? 'border-[#93B9DF]' : 'border-[#C8D9EA]'
      }`}
    >
      <ProjectPreview variant={project.preview} />

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-base font-semibold leading-snug text-[#1D1E26]">
            {project.title[lang]}
          </h3>
          {project.badge && (
            <span className="shrink-0 rounded-full border border-[#B8D1EA] bg-[#E6F0FA] px-2.5 py-0.5 text-[11px] font-semibold text-[#1E4E8C]">
              {project.badge[lang]}
            </span>
          )}
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#525568]">
          {project.summary[lang]}
        </p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono-tech rounded-md border border-[#EAE6EC] bg-[#FCFAFB] px-2 py-0.5 text-[11px] text-[#525568]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#EAE6EC] pt-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-lg bg-[#1E4E8C] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#173D6E]"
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
                className="inline-flex items-center gap-1 rounded-lg border border-[#EAE6EC] bg-white px-2.5 py-1.5 text-xs font-medium text-[#525568] transition-colors hover:border-[#C6DCF0] hover:bg-[#EFF5FB] hover:text-[#1D1E26]"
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
                className="inline-flex items-center gap-1 rounded-lg border border-[#B8D1EA] bg-[#E6F0FA] px-2.5 py-1.5 text-xs font-medium text-[#1E4E8C] transition-colors hover:border-[#1E4E8C] hover:bg-[#D6E6F7]"
              >
                <Figma className="h-3.5 w-3.5" />
                {t.figmaBtn}
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={() => onOpenDetails(project)}
            className="inline-flex cursor-pointer items-center gap-1 rounded-lg px-2 py-1.5 text-xs font-semibold text-[#3B82C4] transition-colors hover:bg-[#E6F0FA] hover:text-[#1E4E8C]"
          >
            <Info className="h-3.5 w-3.5" />
            {t.detailsBtn}
          </button>
        </div>
      </div>
    </article>
  );
}
