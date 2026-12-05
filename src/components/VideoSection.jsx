import React from "react";

const VIDEO_ID = "4vlHH-aKSyU";

export default function VideoSection() {
  return (
    <section id="see-it-work" className="py-24 px-6 bg-white" aria-labelledby="see-it-work-heading">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-10">
          <h2 id="see-it-work-heading" className="text-4xl font-bold mb-4">See it work</h2>
          <p className="text-lg text-slate-500">A short walkthrough, presented by an AI version of Richy Ryan.</p>
        </div>
        <div className="mx-auto w-full max-w-sm">
          <div className="relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-50" style={{ aspectRatio: "9 / 16" }}>
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?rel=0`}
              title="VoiceExecAI: see it work"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  );
}
