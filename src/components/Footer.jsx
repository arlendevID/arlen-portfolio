import { Github, Linkedin, Mail } from 'lucide-react';

export default function Footer({ brand, contact }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[#303844] bg-[#101318] text-[#A9B2BE]">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-1">
          <a
            href="#beranda"
            className="inline-flex items-center gap-1.5 text-[16px] font-semibold tracking-[-0.01em] text-[#F3F5F7]"
          >
            <span>ARLEN</span>
            <span className="text-[#38BDF8]">.DEV</span>
          </a>
          <p className="text-[13px] text-[#788392]">
            Designed &amp; Built by {brand.owner}
          </p>
        </div>

        <div className="flex flex-col gap-4 sm:items-end">
          <div className="flex items-center gap-4">
            <a
              href={contact.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil GitHub Arlen Prima Dinova"
              className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
            >
              <Github size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
              <span>GitHub</span>
            </a>

            <a
              href={contact.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Profil LinkedIn Arlen Prima Dinova"
              className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
            >
              <Linkedin size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>

            <a
              href={`mailto:${contact.email}`}
              aria-label="Kirim email kepada Arlen Prima Dinova"
              className="inline-flex items-center gap-2 text-[13px] text-[#A9B2BE] transition-colors duration-150 hover:text-[#F3F5F7]"
            >
              <Mail size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
              <span>Email</span>
            </a>
          </div>

          <p className="font-mono text-[12px] text-[#788392] tabular-nums">
            &copy; {currentYear} {brand.owner}
          </p>
        </div>
      </div>
    </footer>
  );
}
