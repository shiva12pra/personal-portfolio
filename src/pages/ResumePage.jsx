import { motion } from 'framer-motion';
import { FaGraduationCap, FaDownload } from 'react-icons/fa';
import TimelineItem from '../components/TimelineItem';
import { resumeTimeline } from '../data/siteData';

const coreSkills = [
  'C',
  'Java',
  'Python',
  'SQL',
  'Data Structures',
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Node.js',
  'Git & GitHub',
  'Tailwind CSS'
];

function ResumePage() {
  return (
    <div className="pb-10 pt-6 sm:pt-8">
      <div className="w-full px-5 sm:px-8 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="flex flex-col justify-between gap-4 border-b border-[#E5E7EB] pb-5 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-[#C66A3D]">Resume</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#09090B] sm:text-4xl">
              Education &amp; Skills
            </h1>
          </div>

          <a
            href="/Shiva_pradeep_resume.pdf"
            download
            className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#171717] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] transition hover:bg-[#C66A3D]"
          >
            <FaDownload className="text-xs" /> Download PDF
          </a>
        </motion.div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <FaGraduationCap className="text-[#C66A3D]" />
              <h2 className="text-xl font-semibold text-[#111827]">Education</h2>
            </div>

            <div className="relative mt-5 pl-6">
              <div className="absolute bottom-4 left-2 top-4 w-px bg-[#E7E5E4]" />
              <div className="space-y-4">
                {resumeTimeline.map((entry) => (
                  <TimelineItem key={entry.year + entry.title} entry={entry} />
                ))}
              </div>
            </div>
          </div>

          <aside>
            <div className="rounded-xl border border-[#E7E5E4] bg-[#FFFFFF] p-6 shadow-card">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C66A3D]">
                Core Skills
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {coreSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-[#E7E5E4] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs text-[#171717]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default ResumePage;
