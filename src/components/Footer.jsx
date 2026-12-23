import { FaArrowUp, FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from 'react-icons/fa';
import { contactLinks } from '../data/siteData';

function Footer() {
  const emailUrl =
    contactLinks.find((c) => c.label === 'Email')?.value || 'mailto:shivapradeepnadikudi@gmail.com';
  const emailText = emailUrl.replace('mailto:', '');
  const githubUrl = contactLinks.find((c) => c.label === 'GitHub')?.value || '#';
  const linkedInUrl = contactLinks.find((c) => c.label === 'LinkedIn')?.value || '#';

  return (
    <footer className="border-t border-[#E5E7EB] bg-[#171C26] text-slate-300">
      <div className="w-full px-5 py-10 sm:px-8 lg:px-12 xl:px-16">
        {/* Top Row: Direct Contact CTA */}
        <div className="flex flex-col justify-between gap-6 pb-8 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#C66A3D]">Contact</p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
              Let&apos;s build something together.
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-400">
              Hyderabad, India · Open to internships and engineering roles
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={emailUrl}
              className="inline-flex items-center gap-2 rounded-lg bg-[#C66A3D] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#b55d32]"
            >
              <FaEnvelope className="text-xs" />
              <span>{emailText}</span>
            </a>
            <a
              href="/Shiva_pradeep_resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10"
            >
              <FaFileAlt className="text-xs text-[#C66A3D]" />
              Resume
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#C66A3D] text-[11px] font-bold text-white">
              SP
            </span>
            <p className="text-xs font-medium text-slate-400">
              © {new Date().getFullYear()} Shiva Pradeep. All rights reserved.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:text-white"
            >
              <FaGithub className="text-xs text-[#C66A3D]" />
              GitHub
            </a>
            <a
              href={linkedInUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-white/25 hover:text-white"
            >
              <FaLinkedin className="text-xs text-[#C66A3D]" />
              LinkedIn
            </a>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              aria-label="Scroll back to top"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#C66A3D] hover:bg-[#C66A3D]"
            >
              Top <FaArrowUp className="text-[10px]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
