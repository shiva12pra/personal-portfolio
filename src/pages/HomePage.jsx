import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa';
import { skills, projects, resumeTimeline } from '../data/siteData';
import SkillPanel from '../components/SkillPanel';
import ProjectCard from '../components/ProjectCard';

function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="border-b border-[#E5E7EB] bg-[#F2F2F2] pt-8 sm:pt-12">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="space-y-6 pb-12 sm:pb-16 lg:pb-20"
          >
            <h1 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Hello, I&apos;m Shiva Pradeep!
            </h1>

            <p className="font-mono text-sm text-[#374151] sm:text-base">
              Full stack developer in Hyderabad —
            </p>

            <div className="pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center border border-[#111827] bg-transparent px-7 py-3 text-sm font-medium text-[#111827] transition hover:bg-[#111827] hover:text-white"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[460px]"
          >
            <img
              src="/profile.jpg"
              alt="Shiva Pradeep"
              onError={(event) => {
                event.currentTarget.onerror = null;
                event.currentTarget.src = '/profile.svg';
              }}
              className="w-full object-contain object-bottom"
            />
          </motion.div>
        </div>
      </section>

      {/* Projects */}
      <section className="border-b border-[#E5E7EB] py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C66A3D]">Work</p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#09090B] sm:text-3xl">Projects</h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#374151] transition hover:text-[#09090B]"
            >
              All projects <FaArrowRight />
            </Link>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.id} project={project} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Technical Skills */}
      <section className="border-b border-[#E5E7EB] bg-white py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#C66A3D]">Stack</p>
            <h2 className="mt-1 text-2xl font-extrabold text-[#09090B] sm:text-3xl">Technical Skills</h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill, index) => (
              <SkillPanel key={skill.category} skill={skill} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section className="py-8 sm:py-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mb-5 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#C66A3D]">
                Background
              </p>
              <h2 className="mt-1 text-2xl font-extrabold text-[#09090B] sm:text-3xl">Education</h2>
            </div>
            <Link
              to="/resume"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#374151] transition hover:text-[#09090B]"
            >
              Full resume <FaArrowRight />
            </Link>
          </div>

          <div className="divide-y divide-[#E5E7EB] rounded-xl border border-[#E5E7EB] bg-white shadow-card">
            {resumeTimeline.map((entry) => (
              <div
                key={entry.year + entry.title}
                className="flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-center sm:px-6"
              >
                <div>
                  <h3 className="text-base font-bold text-[#09090B]">{entry.title}</h3>
                  <p className="mt-0.5 text-sm font-medium text-[#374151]">{entry.institution}</p>
                </div>
                <div className="flex items-center gap-3 sm:text-right">
                  <span className="text-xs font-semibold text-[#374151]">{entry.details}</span>
                  <span className="rounded-md border border-[#E5E7EB] bg-[#FAFAFA] px-2.5 py-1 font-mono text-xs font-medium text-[#C66A3D]">
                    {entry.year}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
