import { motion } from 'framer-motion';
import { useMemo, useState } from 'react';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/siteData';

const categories = ['All', 'Featured', 'AI', 'Web', 'Backend', 'Mobile'];

function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return projects;
    if (activeCategory === 'Featured') return projects.filter((project) => project.featured);
    if (activeCategory === 'Web') {
      return projects.filter((project) =>
        project.tags.some((tag) =>
          ['react', 'node', 'javascript', 'html', 'css', 'tailwind'].some((keyword) =>
            tag.toLowerCase().includes(keyword)
          )
        )
      );
    }
    if (activeCategory === 'AI') {
      return projects.filter((project) =>
        project.tags.some((tag) =>
          ['python', 'opencv', 'mediapipe', 'tensorflow', 'computer vision', 'deep learning', 'rag'].some(
            (keyword) => tag.toLowerCase().includes(keyword)
          )
        )
      );
    }
    if (activeCategory === 'Mobile') {
      return projects.filter((project) =>
        project.tags.some((tag) =>
          ['unity', 'arcore', 'c#'].some((keyword) => tag.toLowerCase().includes(keyword))
        )
      );
    }
    if (activeCategory === 'Backend') {
      return projects.filter((project) =>
        project.tags.some((tag) =>
          ['node', 'mongodb', 'mysql', 'fastapi'].some((keyword) => tag.toLowerCase().includes(keyword))
        )
      );
    }
    return projects;
  }, [activeCategory]);

  return (
    <div className="pb-12 pt-6 sm:pt-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-5 sm:flex-row sm:items-end"
        >
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
              Projects
            </h1>
            <p className="mt-1.5 text-sm font-medium text-[#374151] sm:text-base">
              Web applications, computer vision, and applied AI builds.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {categories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-lg border px-3.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-[#09090B] bg-[#09090B] text-white'
                      : 'border-[#E5E7EB] bg-white text-[#374151] hover:border-[#09090B] hover:text-[#09090B]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div className="mt-6 grid gap-5 lg:grid-cols-2">
          {filteredProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default ProjectsPage;
