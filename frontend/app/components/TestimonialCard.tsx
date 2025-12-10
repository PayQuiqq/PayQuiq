interface TestimonialCardProps {
  name: string;
  role: string;
  company?: string;
  quote: string;
}

export function TestimonialCard({
  name,
  role,
  company,
  quote,
}: TestimonialCardProps) {
  return (
    <article className="flex h-full min-h-[180px] items-start gap-4 rounded-2xl border border-slate-200 bg-white px-6 py-5 shadow-sm">
      <div className="mt-1 h-10 w-1.5 rounded-full bg-gradient-to-b from-[#c084fc] to-[#a855f7]" />
      <div>
        <div className="mb-2">
          <h3 className="text-sm font-semibold text-slate-900">{name}</h3>
          <p className="text-xs text-slate-500">
            {role}
            {company ? ` · ${company}` : null}
          </p>
        </div>
        <p className="text-sm leading-relaxed text-slate-600">“{quote}”</p>
      </div>
    </article>
  );
}
