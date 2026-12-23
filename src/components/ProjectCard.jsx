import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

function ProjectCard({ project, index = 0 }) {
  const hasLiveDemo = project.live && project.live !== '#';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.3, delay: index * 0.04 }}
      className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D1D5DB] hover:shadow-elevated"
    >
      <div>
        <div className="flex items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#C66A3D]">
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                project.featured ? 'bg-[#C66A3D]' : 'bg-[#9CA3AF]'
              }`}
            />
            {project.featured ? 'Featured' : 'Project'}
          </span>
          <span className="font-mono text-xs text-[#9CA3AF]">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3 className="mt-3 text-xl font-bold text-[#09090B] transition-colors group-hover:text-[#C66A3D]">
          {project.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#374151]">{project.description}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 text-xs font-semibold text-[#1F2937]"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-[#F3F4F6] pt-4">
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] px-3.5 py-2 text-xs font-medium text-[#111827] transition hover:border-[#111827] hover:bg-white"
        >
          <FaGithub className="text-sm" /> Source Code
        </a>

        {hasLiveDemo ? (
          <a
            href={project.live}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg bg-[#111827] px-3.5 py-2 text-xs font-medium text-white transition hover:bg-[#C66A3D]"
          >
            <FaExternalLinkAlt className="text-[10px]" /> Live Demo
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-lg border border-dashed border-[#E5E7EB] px-3 py-2 text-xs text-[#6B7280]">
            Demo not published
          </span>
        )}
      </div>
    </motion.article>
  );
}

export default ProjectCard;
