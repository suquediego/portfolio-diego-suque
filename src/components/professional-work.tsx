"use client";
import Link from "next/link";
import { ArrowRight, ShieldCheck, ChartNoAxesCombined, Layers } from "lucide-react";
import { useLanguage } from "@/contexts/language-context";
import { professionalCases, professionalLabels } from "@/data/professional-cases";

const icons = { shield: ShieldCheck, chart: ChartNoAxesCombined, layers: Layers };

export function ProfessionalWork() {
  const { language } = useLanguage();
  const labels = professionalLabels[language];
  return (
    <section className="bg-[#E8E8E8] px-4 py-16 md:px-8" aria-labelledby="professional-heading">
      <div className="mx-auto max-w-[1180px]">
        <p className="text-[11px] font-black uppercase tracking-[0.34em] text-[#777777]">{labels.eyebrow}</p>
        <h2 id="professional-heading" className="mt-4 max-w-[920px] text-[38px] font-black leading-[0.98] tracking-[-0.045em] text-[#303030] md:text-[58px]">{labels.heading}</h2>
        <p className="mt-5 max-w-[720px] text-[18px] leading-[1.65] text-[#606060]">{labels.intro}</p>
        <div className="mt-9 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {professionalCases.map((project) => {
            const content = project[language];
            const Icon = icons[project.symbol];
            return (
              <Link key={project.slug} href={`/portfolio/${project.slug}`} className="group flex h-full flex-col rounded-[24px] border border-[#D6D6D6] bg-[#F2F2F2] p-5 shadow-[8px_8px_18px_#cfcfcf,-8px_-8px_18px_#ffffff] transition-transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-offset-4">
                <div aria-hidden="true" className="flex aspect-[16/9] items-center justify-center rounded-[18px] border border-[#DADADA] bg-[#E8E8E8]">
                  <div className="flex size-24 items-center justify-center rounded-[26px] border border-[#D0D0D0] bg-[#F7F7F7] shadow-[7px_7px_16px_#cecece,-7px_-7px_16px_#fff]"><Icon size={44} strokeWidth={1.4} className="text-[#303030]"/></div>
                </div>
                <p className="mt-6 text-[10px] font-bold uppercase tracking-[0.2em] text-[#666666]">{content.category}</p>
                <h3 className="mt-3 text-[27px] font-black leading-tight tracking-[-0.045em] text-[#303030]">{content.title}</h3>
                <p className="mt-4 flex-1 text-[15px] leading-relaxed text-[#606060]">{content.summary}</p>
                <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#303030]">{labels.cta}<ArrowRight size={18} aria-hidden="true"/></span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
export function ProfessionalSkills() {
  const { language } = useLanguage();
  const labels = professionalLabels[language];
  return <section className="mx-auto mt-16 max-w-[1180px] rounded-[30px] border border-[#DADADA] bg-[#F7F7F7] p-7 md:p-10"><h2 className="text-[32px] font-black tracking-[-0.045em] text-[#303030] md:text-[42px]">{labels.skillsTitle}</h2><p className="mt-5 max-w-[850px] text-[18px] leading-[1.7] text-[#606060]">{labels.skillsText}</p></section>;
}
