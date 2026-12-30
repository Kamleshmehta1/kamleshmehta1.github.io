import React from 'react';
import { usePortfolio } from '../../context/PortfolioContext';

export const PrintableResume: React.FC = () => {
  const { data } = usePortfolio();
  const { profile, experience, skillCategories, education } = data;

  return (
    <div className="print-only mx-auto max-w-[210mm] bg-white p-2 text-zinc-900">
      <header className="border-b-2 border-zinc-900 pb-3">
        <h1 className="text-2xl font-bold uppercase tracking-wide">{profile.name}</h1>
        <p className="mt-0.5 text-sm font-semibold text-zinc-700">
          {profile.role} | {profile.tagline}
        </p>
        <p className="mt-1 text-[11px] text-zinc-600">
          {profile.location}
          {profile.showPhone && profile.phone ? ` | ${profile.phone}` : ''}
          {` | ${profile.email} | ${profile.linkedinUrl.replace('https://www.', '')} | ${profile.githubUrl.replace('https://', '')}`}
        </p>
      </header>

      <section className="mt-4">
        <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider">
          Summary
        </h2>
        <p className="mt-1.5 text-[11px] leading-relaxed text-zinc-700">{profile.summary}</p>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider">
          Technical Skills
        </h2>
        <div className="mt-1.5 space-y-1 text-[11px]">
          {skillCategories.map((cat) => (
            <div key={cat.id}>
              <strong>{cat.name}: </strong>
              <span className="text-zinc-700">{cat.skills.map((s) => s.name).join(', ')}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider">
          Experience
        </h2>
        <div className="mt-2 space-y-3">
          {experience.map((exp) => (
            <div key={exp.id}>
              <div className="flex items-baseline justify-between gap-2">
                <div className="text-xs font-bold">
                  {exp.role} <span className="font-normal text-zinc-600">| {exp.company}</span>
                </div>
                <span className="text-[10px] text-zinc-600">{exp.period}</span>
              </div>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[10.5px] leading-snug text-zinc-700">
                {exp.highlights.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-4">
        <h2 className="border-b border-zinc-300 pb-1 text-xs font-bold uppercase tracking-wider">
          Education &amp; Problem Solving
        </h2>
        {education.map((edu) => (
          <p key={edu.id} className="mt-1.5 text-[11px] text-zinc-700">
            <strong>{edu.degree}</strong>
            {edu.specialization ? ` — ${edu.specialization}` : ''} | {edu.institution} | {edu.period}
          </p>
        ))}
        <p className="mt-1 text-[11px] text-zinc-700">
          <strong>Problem Solving:</strong> {profile.leetcodeSolved} LeetCode Problems Solved
        </p>
      </section>
    </div>
  );
};
