import { useState } from 'react';
import {
  Github,
  ArrowUpRight,
  Layers,
  Trophy,
  CheckCircle2,
  Settings,
  Car,
  MapPin,
  Compass,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { fadeRiseVariants, viewportOnce } from '../utils/motion';

function QuizifyIllustration() {
  const categories = [
    { name: 'Pemrograman Web', subtopic: 'Dasar HTML, CSS & HTTP', count: '15 soal', active: true },
    { name: 'Struktur Data', subtopic: 'Array, Stack & Queue', count: '12 soal', active: false },
    { name: 'Basis Data Relasional', subtopic: 'Query SQL & Relasi Tabel', count: '10 soal', active: false },
  ];

  const leaderboard = [
    { rank: '01', name: 'Rizky Pratama', score: '940' },
    { rank: '02', name: 'Nadia Putri', score: '890' },
    { rank: '03', name: 'Dimas Saputra', score: '855' },
  ];

  return (
    <div
      role="img"
      aria-label="Ilustrasi antarmuka proyek QUIZIFY menampilkan kategori kuis, panel manajemen admin, dan leaderboard"
      className="relative flex w-full flex-col gap-3 bg-[#101318] p-4 sm:aspect-[16/9] sm:gap-4 sm:p-6 select-none"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303844] pb-3">
        <div className="flex min-w-0 items-center gap-2">
          <span className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#38BDF8]" />
          <span className="truncate font-mono text-[12px] font-medium text-[#F3F5F7]">
            QUIZIFY · Flutter + Laravel API
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] text-[#788392]">
          Ilustrasi antarmuka proyek
        </span>
      </div>

      <div className="grid flex-1 grid-cols-1 gap-3 sm:grid-cols-12 sm:gap-4">
        {/* Left: Mobile Quiz Categories & Subtopics */}
        <div className="flex flex-col justify-between rounded-[10px] border border-[#303844] bg-[#171C23] p-3.5 sm:col-span-7">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-[12px] font-medium text-[#F3F5F7]">
              <Layers size={15} strokeWidth={1.5} className="shrink-0 text-[#38BDF8]" />
              <span>Kategori &amp; Subtema Kuis</span>
            </div>
            <span className="shrink-0 font-mono text-[11px] text-[#788392] tabular-nums">
              3 modul
            </span>
          </div>

          <div className="mt-3 flex flex-col gap-2">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className={`flex items-center justify-between rounded-[6px] border px-3 py-2 ${
                  cat.active
                    ? 'border-[#38BDF8]/50 bg-[#1D242E]'
                    : 'border-[#303844]/80 bg-[#101318]/60'
                }`}
              >
                <div className="min-w-0">
                  <p className="truncate text-[12px] font-medium text-[#F3F5F7]">
                    {cat.name}
                  </p>
                  <p className="truncate text-[11px] text-[#788392]">{cat.subtopic}</p>
                </div>
                <span className="ml-2 shrink-0 font-mono text-[11px] text-[#A9B2BE] tabular-nums">
                  {cat.count}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Scoring & Leaderboard + Admin indicator */}
        <div className="flex flex-col justify-between gap-3 sm:col-span-5">
          <div className="flex-1 rounded-[10px] border border-[#303844] bg-[#171C23] p-3.5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-[12px] font-medium text-[#F3F5F7]">
                <Trophy size={15} strokeWidth={1.5} className="shrink-0 text-[#38BDF8]" />
                <span>Leaderboard</span>
              </div>
              <span className="font-mono text-[11px] text-[#788392]">Skor</span>
            </div>

            <div className="mt-2.5 flex flex-col gap-1.5">
              {leaderboard.map((row, idx) => (
                <div
                  key={row.rank}
                  className="flex items-center justify-between rounded-[6px] bg-[#101318]/70 px-2.5 py-1.5 text-[11px]"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      className={`font-mono tabular-nums ${
                        idx === 0 ? 'text-[#38BDF8] font-medium' : 'text-[#788392]'
                      }`}
                    >
                      {row.rank}
                    </span>
                    <span className="truncate text-[#F3F5F7]">{row.name}</span>
                  </div>
                  <span className="font-mono text-[#A9B2BE] tabular-nums">{row.score}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between rounded-[10px] border border-[#303844] bg-[#171C23] px-3.5 py-2.5">
            <div className="flex items-center gap-2 text-[11px] text-[#A9B2BE]">
              <Settings size={14} strokeWidth={1.5} className="shrink-0 text-[#788392]" />
              <span>Admin Quiz &amp; MySQL</span>
            </div>
            <span className="font-mono text-[11px] text-[#38BDF8]">REST</span>
          </div>
        </div>
      </div>

      <p className="font-mono text-[11px] text-[#788392] sm:hidden">
        Ilustrasi antarmuka proyek
      </p>
    </div>
  );
}

function TragatransIllustration() {
  const services = [
    { title: 'Sewa Mobil Yogyakarta', detail: 'Unit keluarga & perjalanan grup' },
    { title: 'Paket Wisata Harian', detail: 'Rute destinasi budaya & alam Jogja' },
  ];

  return (
    <div
      role="img"
      aria-label="Ilustrasi antarmuka website TRAGAtrans menampilkan informasi sewa mobil dan paket wisata Yogyakarta"
      className="relative flex w-full flex-col gap-3 bg-[#101318] p-4 sm:aspect-[16/9] sm:gap-4 sm:p-6 select-none"
    >
      {/* Browser chrome header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#303844] pb-3">
        <div className="flex min-w-0 items-center gap-1.5">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#303844]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#303844]" />
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#303844]" />
          <span className="ml-2 truncate font-mono text-[12px] font-medium text-[#F3F5F7]">
            TRAGAtrans Jogja · Web Interface
          </span>
        </div>
        <span className="hidden sm:inline font-mono text-[11px] text-[#788392]">
          Ilustrasi antarmuka proyek
        </span>
      </div>

      {/* Inner light webpage preview filling container evenly */}
      <div className="flex flex-1 flex-col justify-between rounded-[10px] border border-[#303844] bg-[#F5F5F2] p-4 sm:p-5 text-[#252A30]">
        <div className="flex items-center justify-between gap-2 border-b border-[#252A30]/10 pb-3">
          <span className="font-mono text-[12px] font-semibold text-[#252A30]">
            TRAGAtrans
          </span>
          <div className="hidden sm:flex items-center gap-4 text-[11px] text-[#606B76]">
            <span className="text-[#075985] font-medium">Layanan Armada</span>
            <span>Paket Wisata</span>
            <span>Kontak</span>
          </div>
          <div className="flex shrink-0 items-center gap-1 text-[11px] text-[#606B76]">
            <MapPin size={13} strokeWidth={1.5} className="shrink-0 text-[#075985]" />
            <span>Yogyakarta</span>
          </div>
        </div>

        <div className="mt-4 grid flex-1 grid-cols-1 gap-4 sm:grid-cols-12 sm:items-center">
          <div className="sm:col-span-6">
            <p className="font-mono text-[11px] text-[#075985]">
              Transportasi &amp; Perjalanan Wisata
            </p>
            <p className="mt-1.5 text-[14px] sm:text-[16px] font-medium leading-[1.35] text-[#252A30]">
              Informasi sewa mobil dan paket wisata di Yogyakarta
            </p>
            <p className="mt-2 text-[12px] leading-[1.55] text-[#606B76]">
              Antarmuka responsif untuk memudahkan calon pelanggan melihat pilihan armada dan rute perjalanan.
            </p>
          </div>

          <div className="flex flex-col gap-2.5 sm:col-span-6">
            {services.map((srv, index) => (
              <div
                key={srv.title}
                className="flex items-start gap-2.5 rounded-[8px] border border-[#252A30]/10 bg-[#FFFFFF] p-3"
              >
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#ECEEEB] text-[#075985]">
                  {index === 0 ? (
                    <Car size={14} strokeWidth={1.5} />
                  ) : (
                    <Compass size={14} strokeWidth={1.5} />
                  )}
                </span>
                <div className="min-w-0">
                  <p className="text-[12px] font-medium text-[#252A30]">{srv.title}</p>
                  <p className="text-[11px] text-[#606B76]">{srv.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <p className="font-mono text-[11px] text-[#788392] sm:hidden">
        Ilustrasi antarmuka proyek
      </p>
    </div>
  );
}

export default function ProjectCard({ project, reversed = false }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const showScreenshot = project.previewImage && !imageError;

  return (
    <motion.article
      initial={shouldReduceMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={viewportOnce}
      variants={fadeRiseVariants}
      className="group rounded-[16px] border border-[#303844] bg-[#1D242E] p-5 sm:p-8 transition-colors duration-200 hover:border-[#3E4958]"
    >
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Preview Visual Column */}
        <div
          className={`lg:col-span-7 ${
            reversed ? 'lg:order-2' : 'lg:order-1'
          }`}
        >
          <div className="overflow-hidden rounded-[10px] border border-[#303844] bg-[#101318] transition-colors duration-200 group-hover:border-[#38BDF8]/40">
            {showScreenshot && (
              <img
                src={project.previewImage}
                alt={`Pratinjau proyek ${project.name}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
                className={`aspect-[16/9] w-full object-cover transition-opacity duration-200 ${
                  imageLoaded ? 'block opacity-100' : 'hidden opacity-0'
                }`}
              />
            )}

            {(!showScreenshot || !imageLoaded) && (
              project.id === 'quizify' ? (
                <QuizifyIllustration />
              ) : (
                <TragatransIllustration />
              )
            )}
          </div>
        </div>

        {/* Project Details Column */}
        <div
          className={`flex flex-col justify-between lg:col-span-5 ${
            reversed ? 'lg:order-1' : 'lg:order-2'
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[12px] tabular-nums">
              <div className="flex items-center gap-2">
                <span className="text-[#38BDF8] font-medium">{project.index}</span>
                <span className="text-[#788392]">/</span>
                <span className="text-[#A9B2BE]">{project.category}</span>
              </div>
              <span className="text-[#788392]">Status: {project.status}</span>
            </div>

            <h3 className="mt-3 text-[24px] sm:text-[28px] font-medium leading-[1.2] tracking-[-0.01em] text-[#F3F5F7]">
              {project.name}
            </h3>

            <p className="mt-3 text-[14px] sm:text-[15px] leading-[1.65] text-[#A9B2BE]">
              {project.description}
            </p>

            {/* Main Features */}
            <div className="mt-5 border-t border-[#303844] pt-4">
              <p className="font-mono text-[12px] text-[#788392]">Fitur utama</p>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-[13px] text-[#F3F5F7]"
                  >
                    <CheckCircle2
                      size={15}
                      strokeWidth={1.5}
                      className="shrink-0 text-[#38BDF8]"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-5">
              <p className="font-mono text-[12px] text-[#788392]">Teknologi</p>
              <ul className="mt-2 flex flex-wrap gap-2" aria-label={`Teknologi proyek ${project.name}`}>
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="inline-flex h-7 items-center rounded-[6px] border border-[#303844] bg-[#171C23] px-2.5 font-mono text-[12px] text-[#A9B2BE]"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-7 pt-1">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 items-center gap-2.5 rounded-[8px] border border-[#303844] bg-[#171C23] px-4 text-[14px] font-medium text-[#F3F5F7] transition-[background-color,border-color,transform] duration-150 hover:border-[#38BDF8]/60 hover:bg-[#101318] active:scale-[0.98]"
            >
              <Github size={16} strokeWidth={1.5} className="text-[#A9B2BE]" aria-hidden="true" />
              <span>View on GitHub</span>
              <ArrowUpRight size={16} strokeWidth={1.5} className="text-[#788392]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
