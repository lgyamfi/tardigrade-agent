import Link from "next/link";
import { neighbors } from "@/lib/docsNav";

export function DocArticle({
  slug,
  label,
  title,
  children,
}: {
  slug: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  const { prev, next } = neighbors(slug);

  return (
    <article className="min-w-0 max-w-[760px] pb-10">
      <div className="eyebrow mb-3">{label}</div>
      <h1 className="font-display text-[clamp(2.1rem,4.5vw,3rem)] mb-8 leading-[1.02]">{title}</h1>
      <div className="prose">{children}</div>

      <div className="mt-16 pt-8 rule-t grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prev ? (
          <Link
            href={`/docs/${prev.slug}`}
            className="group rounded-lg p-4 bg-paper-2 hover:bg-paper-3 transition-colors"
          >
            <div className="eyebrow mb-1.5">← previous</div>
            <div className="text-[14.5px] font-medium text-ink group-hover:text-rust transition-colors">
              {prev.title}
            </div>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/docs/${next.slug}`}
            className="group rounded-lg p-4 bg-paper-2 hover:bg-paper-3 transition-colors text-right"
          >
            <div className="eyebrow mb-1.5">next →</div>
            <div className="text-[14.5px] font-medium text-ink group-hover:text-rust transition-colors">
              {next.title}
            </div>
          </Link>
        )}
      </div>
    </article>
  );
}
