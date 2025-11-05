"use client";

import { useMemo, useState } from "react";
import {
  DEFAULT_REQUEST,
  ShortsPlan,
  Tone,
  generateShortPlan,
} from "@/lib/shortsGenerator";

const toneLabels: Record<Tone, string> = {
  hype: "High Energy",
  educational: "Educational",
  storytelling: "Storytelling",
  inspirational: "Inspirational",
  humorous: "Humorous",
};

const toneDescriptions: Record<Tone, string> = {
  hype: "Fast-paced delivery with hard-hitting transitions.",
  educational: "Clear walkthrough with structured explanations.",
  storytelling: "Narrative-driven with tension and release.",
  inspirational: "Motivational pacing with emotional lifts.",
  humorous: "Comedic timing and playful sound design.",
};

const formatDuration = (seconds: number) =>
  `${Math.floor(seconds / 60)}:${(seconds % 60).toString().padStart(2, "0")}`;

export default function Home() {
  const [form, setForm] = useState(DEFAULT_REQUEST);
  const [plan, setPlan] = useState<ShortsPlan>(() => generateShortPlan(form));
  const [copied, setCopied] = useState(false);

  const estimatedWordCount = useMemo(
    () => Math.round(form.durationSeconds * 2),
    [form.durationSeconds]
  );

  const handleGenerate = () => {
    setPlan(generateShortPlan(form));
    setCopied(false);
  };

  const handleCopy = async () => {
    const text = serializePlan(plan);
    if (navigator?.clipboard) {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 pb-14 text-white">
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-6 py-14 lg:flex-row">
        <section className="w-full rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur">
          <header className="mb-8">
            <p className="text-sm uppercase tracking-[0.3em] text-emerald-200/80">
              AI Shorts Director
            </p>
            <h1 className="mt-2 text-4xl font-semibold text-emerald-100">
              Craft YouTube Shorts that hook in seconds
            </h1>
            <p className="mt-3 max-w-xl text-sm text-slate-300">
              Describe the story you want to tell and instantly get a hook,
              beat-by-beat script, editing cues, and hashtag pack tuned for
              Shorts performance.
            </p>
          </header>

          <form
            className="flex flex-col gap-6"
            onSubmit={(event) => {
              event.preventDefault();
              handleGenerate();
            }}
          >
            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                Topic
              </span>
              <input
                value={form.topic}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, topic: event.target.value }))
                }
                placeholder="e.g. Automating your morning routine with AI"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                required
              />
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                Target Audience
              </span>
              <input
                value={form.audience}
                onChange={(event) =>
                  setForm((prev) => ({ ...prev, audience: event.target.value }))
                }
                placeholder="e.g. Busy solopreneurs"
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
              />
            </label>

            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                  Duration
                </span>
                <span className="text-sm text-emerald-200">
                  {form.durationSeconds}s • ~{estimatedWordCount} words
                </span>
              </div>
              <input
                type="range"
                min={35}
                max={60}
                value={form.durationSeconds}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    durationSeconds: Number(event.target.value),
                  }))
                }
                className="w-full accent-emerald-400"
              />
              <p className="text-xs text-slate-400">
                Sweet spot for Shorts is {formatDuration(form.durationSeconds)}.
                The generator auto-balances beats for this timing.
              </p>
            </div>

            <fieldset className="flex flex-col gap-3">
              <legend className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                Tone Pack
              </legend>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {(Object.keys(toneLabels) as Tone[]).map((tone) => {
                  const isActive = form.tone === tone;
                  return (
                    <button
                      type="button"
                      key={tone}
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          tone,
                        }))
                      }
                      className={`rounded-2xl border px-4 py-4 text-left transition hover:border-emerald-400/60 hover:bg-emerald-400/5 ${
                        isActive
                          ? "border-emerald-400 bg-emerald-400/10"
                          : "border-white/10 bg-white/5"
                      }`}
                    >
                      <p className="text-sm font-semibold text-white">
                        {toneLabels[tone]}
                      </p>
                      <p className="mt-2 text-xs text-slate-300">
                        {toneDescriptions[tone]}
                      </p>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="flex flex-col gap-2">
              <span className="text-sm font-semibold uppercase tracking-wide text-slate-200">
                Call to Action
              </span>
              <textarea
                value={form.callToAction}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    callToAction: event.target.value,
                  }))
                }
                rows={3}
                className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-white placeholder:text-slate-400 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40"
                placeholder="What should viewers do after watching?"
              />
              <p className="text-xs text-slate-400">
                Leave blank to auto-generate a CTA that fits your tone.
              </p>
            </label>

            <label className="inline-flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
              <input
                type="checkbox"
                checked={form.includeHashtags}
                onChange={(event) =>
                  setForm((prev) => ({
                    ...prev,
                    includeHashtags: event.target.checked,
                  }))
                }
                className="size-4 accent-emerald-400"
              />
              <span className="text-sm text-slate-200">
                Include discovery-ready hashtag pack
              </span>
            </label>

            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-300 focus:outline-none focus:ring-2 focus:ring-emerald-200/60"
            >
              Generate Blueprint
            </button>
          </form>
        </section>

        <aside className="w-full rounded-3xl border border-white/10 bg-white/10 p-8 backdrop-blur">
          <div className="flex flex-col gap-6">
            <header className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/80">
                  Production Blueprint
                </p>
                <h2 className="mt-2 text-2xl font-semibold text-white">
                  {plan.title}
                </h2>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="rounded-full border border-white/20 px-4 py-2 text-xs font-semibold text-white transition hover:border-emerald-400/50 hover:bg-emerald-400/10"
                >
                  {copied ? "Copied!" : "Copy Script"}
                </button>
                <button
                  onClick={handleGenerate}
                  className="rounded-full border border-white/0 bg-white/90 px-4 py-2 text-xs font-semibold text-slate-900 transition hover:bg-white"
                >
                  Remix
                </button>
              </div>
            </header>

            <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-950/40 p-5">
              <h3 className="text-sm font-semibold text-emerald-100">Hook</h3>
              <p className="text-sm text-slate-200">{plan.hook}</p>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                Duration • {form.durationSeconds}s
              </p>
            </div>

            <div className="space-y-5">
              {plan.beats.map((beat, index) => (
                <article
                  key={beat.label + index}
                  className="rounded-2xl border border-white/10 bg-slate-950/30 p-5"
                >
                  <header className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                        Beat {index + 1}
                      </p>
                      <h4 className="text-lg font-semibold text-white">
                        {beat.label}
                      </h4>
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                      {beat.duration}s
                    </span>
                  </header>
                  <p className="mt-3 text-sm leading-relaxed text-slate-200">
                    {beat.script}
                  </p>
                  <div className="mt-4 grid gap-3 rounded-xl border border-white/5 bg-white/[0.04] p-3 text-xs text-slate-200 md:grid-cols-3">
                    <p>
                      <span className="font-semibold text-emerald-100">
                        B-Roll:
                      </span>{" "}
                      {beat.bRollPrompt}
                    </p>
                    <p>
                      <span className="font-semibold text-emerald-100">
                        On-Screen:
                      </span>{" "}
                      {beat.onScreenText}
                    </p>
                    <p>
                      <span className="font-semibold text-emerald-100">
                        Audio:
                      </span>{" "}
                      {beat.audioCue}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <section className="grid gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-6 md:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">
                  Pacing Note
                </h3>
                <p className="mt-2 text-sm text-slate-200">{plan.paceTip}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">
                  Voiceover Prompt
                </h3>
                <p className="mt-2 text-sm text-slate-200">
                  {plan.voiceOverPrompt}
                </p>
              </div>
            </section>

            <section className="rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">
                Editing Moves
              </h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-200">
                {plan.editingNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
              {plan.hashtags.length > 0 && (
                <div className="mt-5">
                  <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    Hashtags
                  </p>
                  <p className="mt-2 text-sm text-emerald-100">
                    {plan.hashtags.join("  ")}
                  </p>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-white/10 bg-slate-950/40 p-6">
              <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-emerald-100">
                Producer Summary
              </h3>
              <p className="mt-2 text-sm text-slate-200">{plan.summary}</p>
            </section>
          </div>
        </aside>
      </main>
    </div>
  );
}

const serializePlan = (plan: ShortsPlan) => {
  const beatSections = plan.beats
    .map(
      (beat, index) =>
        `Beat ${index + 1}: ${beat.label} (${beat.duration}s)\n` +
        `${beat.script}\n` +
        `• B-Roll: ${beat.bRollPrompt}\n` +
        `• On-Screen: ${beat.onScreenText}\n` +
        `• Audio: ${beat.audioCue}`
    )
    .join("\n\n");

  return [
    `Title: ${plan.title}`,
    `Hook: ${plan.hook}`,
    beatSections,
    `Pacing Tip: ${plan.paceTip}`,
    `Voiceover Prompt: ${plan.voiceOverPrompt}`,
    `Editing Moves: ${plan.editingNotes.join(" | ")}`,
    plan.hashtags.length ? `Hashtags: ${plan.hashtags.join(" ")}` : "",
    `Summary: ${plan.summary}`,
  ]
    .filter(Boolean)
    .join("\n\n");
};
