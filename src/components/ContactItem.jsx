import { ArrowUpRight } from 'lucide-react';

export default function ContactItem({
  icon: Icon,
  label,
  value,
  href,
  external = false,
}) {
  const content = (
    <div className="flex items-start gap-3.5">
      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] border border-[#303844] bg-[#171C23] text-[#788392]">
        <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[12px] text-[#788392]">{label}</p>
        <p className="mt-0.5 break-words text-[14px] sm:text-[15px] font-medium text-[#F3F5F7]">
          {value}
        </p>
      </div>
      {href && (
        <span className="mt-1 shrink-0 text-[#788392] transition-colors duration-150 group-hover:text-[#38BDF8]">
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </span>
      )}
    </div>
  );

  if (!href) {
    return (
      <div className="rounded-[12px] border border-[#303844] bg-[#1D242E] p-5">
        {content}
      </div>
    );
  }

  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="group block rounded-[12px] border border-[#303844] bg-[#1D242E] p-5 transition-colors duration-150 hover:border-[#38BDF8]/50 hover:bg-[#171C23]"
    >
      {content}
    </a>
  );
}
