"use client";

import { useWebsiteExtras } from "@/presentation/providers/WebsiteCmsProvider";
import { Text } from "@/presentation/components/common/Text";

export function DynamicCmsSections() {
  const { team, testimonials, faq } = useWebsiteExtras();

  return (
    <>
      {team.length > 0 && (
        <section
          id="team"
          className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
        >
          <div className="w-full max-w-7xl mx-auto space-y-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span className="h-[2px] w-5 sm:w-6 bg-cyan-400 rounded-full inline-block" />
                <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
                  TEAM
                </Text>
              </div>
              <Text variant="h1" as="h2" className="text-white block">
                Meet Our Team
              </Text>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={member.id}
                  className="rounded-2xl bg-slate-950/60 border border-slate-800/80 p-6 space-y-3"
                >
                  {typeof member.content?.imageUrl === "string" && member.content.imageUrl && (
                    <img
                      src={member.content.imageUrl}
                      alt={member.name}
                      className="h-16 w-16 rounded-full object-cover border border-slate-700"
                    />
                  )}
                  <h3 className="text-lg font-semibold text-white">{member.name}</h3>
                  {typeof member.content?.designation === "string" && member.content.designation && (
                    <p className="text-xs font-medium uppercase tracking-wide text-cyan-400">
                      {member.content.designation}
                    </p>
                  )}
                  {typeof member.content?.bio === "string" && member.content.bio && (
                    <p className="text-sm text-slate-400">{member.content.bio}</p>
                  )}
                  <div className="flex flex-wrap gap-3 pt-1">
                    {typeof member.content?.linkedinUrl === "string" && member.content.linkedinUrl && (
                      <a
                        href={member.content.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-cyan-400 hover:text-cyan-300"
                      >
                        LinkedIn →
                      </a>
                    )}
                    {typeof member.content?.email === "string" && member.content.email && (
                      <a
                        href={`mailto:${member.content.email}`}
                        className="text-xs font-semibold text-slate-300 hover:text-white"
                      >
                        {member.content.email}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {testimonials.length > 0 && (
        <section
          id="testimonials"
          className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
        >
          <div className="w-full max-w-7xl mx-auto space-y-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span className="h-[2px] w-5 sm:w-6 bg-blue-500 rounded-full inline-block" />
                <Text variant="eyebrow" as="span" className="text-blue-400 font-semibold">
                  TESTIMONIALS
                </Text>
              </div>
              <Text variant="h1" as="h2" className="text-white block">
                What Clients Say
              </Text>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((item) => {
                const ratingNum = Number(item.content?.rating || 0);
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-slate-950/60 border border-slate-800/80 p-6 space-y-4 flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {ratingNum > 0 && (
                        <div className="text-amber-400 text-sm tracking-wider">
                          {"★".repeat(Math.min(5, Math.max(1, Math.round(ratingNum))))}
                        </div>
                      )}
                      <p className="text-sm text-slate-300 leading-relaxed">
                        &ldquo;{String(item.content?.review || "")}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center gap-3 pt-2">
                      {typeof item.content?.imageUrl === "string" && item.content.imageUrl && (
                        <img
                          src={item.content.imageUrl}
                          alt={item.name}
                          className="h-10 w-10 rounded-full object-cover border border-slate-700 shrink-0"
                        />
                      )}
                      <div>
                        <p className="font-semibold text-white">{item.name}</p>
                        {typeof item.content?.designation === "string" && item.content.designation && (
                          <p className="text-xs text-slate-400">{item.content.designation}</p>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {faq.length > 0 && (
        <section
          id="faq"
          className="relative w-full py-20 sm:py-28 px-5 sm:px-8 lg:px-12 xl:px-16 bg-transparent text-white border-t border-slate-900"
        >
          <div className="w-full max-w-7xl mx-auto space-y-10">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center space-x-2">
                <span className="h-[2px] w-5 sm:w-6 bg-cyan-400 rounded-full inline-block" />
                <Text variant="eyebrow" as="span" className="text-cyan-400 font-semibold">
                  FAQ
                </Text>
              </div>
              <Text variant="h1" as="h2" className="text-white block">
                Frequently Asked Questions
              </Text>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {faq.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-slate-950/60 border border-slate-800/80 p-6 space-y-2"
                >
                  {typeof item.content?.category === "string" && item.content.category && (
                    <span className="inline-block text-[11px] font-semibold uppercase tracking-wide text-cyan-400">
                      {item.content.category}
                    </span>
                  )}
                  <h3 className="text-base font-semibold text-white">
                    {String(item.content?.question || item.name)}
                  </h3>
                  <p className="text-sm text-slate-400">
                    {String(item.content?.answer || "")}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
