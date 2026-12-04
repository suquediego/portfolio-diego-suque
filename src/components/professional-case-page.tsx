"use client";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/page-shell";
import { useLanguage } from "@/contexts/language-context";
import { professionalCases, professionalLabels, type ProfessionalCaseSlug } from "@/data/professional-cases";

export function ProfessionalCasePage({ slug }: { slug: ProfessionalCaseSlug }) {
  const { language } = useLanguage();
  const labels = professionalLabels[language];
  const project = professionalCases.find((entry) => entry.slug === slug);
  if (!project) return null;
  const content = project[language];
  const sections = [[labels.context, content.context], [labels.challenge, content.challenge], [labels.role, content.role], [labels.decisions, content.decisions], [labels.outcome, content.outcome]];
  return (
    <PageShell variant="case">
      <article className="mx-auto max-w-[1180px] px-4 pt-16 md:px-8">
        <Link href="/portfolio" className="inline-flex items-center gap-2 text-sm font-semibold text-[#606060]"><ArrowLeft size={18}/>{labels.back}</Link>
        <header className="mt-10 border-b border-[#DADADA] pb-12">
          <p className="text-[11px] font-black uppercase tracking-[0.24em] text-[#666666]">{content.category}</p>
          <h1 className="mt-5 max-w-[1000px] text-[46px] font-black leading-[0.98] tracking-[-0.055em] text-[#303030] md:text-[76px]">{content.title}</h1>
          <p className="mt-6 max-w-[820px] text-xl leading-relaxed text-[#606060]">{content.summary}</p>
          <p className="mt-5 max-w-[760px] text-sm leading-relaxed text-[#666666]">{labels.notice}</p>
        </header>
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          {sections.slice(0,3).map(([heading,body])=><section key={heading} className="rounded-[28px] border border-[#DADADA] bg-[#F7F7F7] p-7 md:p-9"><h2 className="text-[28px] font-black tracking-[-0.04em] text-[#303030]">{heading}</h2><p className="mt-5 text-[17px] leading-[1.75] text-[#606060]">{body}</p></section>)}
          <section className="rounded-[28px] border border-[#DADADA] bg-[#F7F7F7] p-7 md:p-9"><h2 className="text-[28px] font-black tracking-[-0.04em] text-[#303030]">{labels.skills}</h2><ul className="mt-5 grid gap-3 sm:grid-cols-2">{content.skills.map(skill=><li key={skill} className="border-b border-[#DADADA] pb-2 text-[15px] font-semibold text-[#606060]">{skill}</li>)}</ul></section>
        </div>
        <section className="mt-16"><h2 className="text-[38px] font-black tracking-[-0.045em] text-[#303030]">{labels.process}</h2>
          <ol className="mt-6 grid gap-5 md:grid-cols-3">{content.steps.map(([heading,body],i)=><li key={heading} className="rounded-[26px] border border-[#DADADA] bg-[#F2F2F2] p-7"><div className="flex items-center justify-between"><span className="text-4xl font-black text-[#303030]">0{i+1}</span>{i<content.steps.length-1&&<ArrowRight size={24} className="text-[#777777]" aria-hidden="true"/>}</div><h3 className="mt-5 text-2xl font-black tracking-tight">{heading}</h3><p className="mt-4 text-[16px] leading-relaxed text-[#606060]">{body}</p></li>)}</ol>
        </section>
        <div className="mt-16 grid gap-8 md:grid-cols-2">{sections.slice(3).map(([heading,body])=><section key={heading} className="border-t border-[#DADADA] pt-7"><h2 className="text-[30px] font-black tracking-[-0.045em] text-[#303030]">{heading}</h2><p className="mt-5 text-[17px] leading-[1.75] text-[#606060]">{body}</p></section>)}</div>
        <Link href="/portfolio" className="mt-16 inline-flex items-center gap-2 font-semibold text-[#303030]"><ArrowLeft size={18}/>{labels.back}</Link>
      </article>
    </PageShell>
  );
}
