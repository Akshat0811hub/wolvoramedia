"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  Download,
  Send,
  CheckCircle2,
  AlertCircle,
  ArrowUpRight,
  RotateCcw,
} from "lucide-react";
import {
  SERVICE_FAMILIES,
  SERVICES,
  getServiceBySlug,
  getServicesByFamily,
} from "@/data/services";
import { getCaseStudyBySlug } from "@/data/work";
import { siteConfig } from "@/data/site";

interface FormState {
  name: string;
  email: string;
  organisation: string;
  service: string;
  projectRef: string;
  contextAnswer: string;
  brief: string;
  timeline: string;
  budget: string;
}

export function ContactBriefForm() {
  const searchParams = useSearchParams();

  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    organisation: "",
    service: "help-me-choose",
    projectRef: "",
    contextAnswer: "",
    brief: "",
    timeline: "Still exploring",
    budget: "Still exploring",
  });

  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [generatedRef, setGeneratedRef] = useState("");

  // Preserve service, project and search brief context from referring page
  useEffect(() => {
    const svc = searchParams.get("service");
    const proj = searchParams.get("project");
    const briefQ = searchParams.get("brief");

    setForm((prev) => ({
      ...prev,
      service:
        svc && (svc === "help-me-choose" || getServiceBySlug(svc))
          ? svc
          : prev.service,
      projectRef: proj && getCaseStudyBySlug(proj) ? proj : prev.projectRef,
      brief:
        briefQ && !prev.brief
          ? `Looking for help with: ${briefQ}`
          : prev.brief,
    }));
  }, [searchParams]);

  const selectedService = useMemo(
    () => (form.service === "help-me-choose" ? null : getServiceBySlug(form.service)),
    [form.service]
  );

  const referredProject = useMemo(
    () => (form.projectRef ? getCaseStudyBySlug(form.projectRef) : null),
    [form.projectRef]
  );

  // Context-aware optional follow-up prompt based on chosen service
  const contextPrompt = useMemo(() => {
    if (!selectedService) return null;
    if (selectedService.contactCategory === "voice") {
      return {
        label: "What do callers most often need help with? (Optional)",
        placeholder:
          "e.g. Store hours, booking slots, holding stock, or asking for a specific team member",
      };
    }
    if (selectedService.contactCategory === "software") {
      return {
        label: "Which tool or spreadsheet holds the data today? (Optional)",
        placeholder:
          "e.g. Google Sheets, Excel stock tabs, WhatsApp messages, Gmail inbox",
      };
    }
    if (
      selectedService.contactCategory === "creator" ||
      selectedService.contactCategory === "content"
    ) {
      return {
        label: "Who is the audience or city you want to reach? (Optional)",
        placeholder:
          "e.g. Urban coffee/beverage regulars in Mumbai & Bengaluru, age 22–38",
      };
    }
    return null;
  }, [selectedService]);

  const updateField = <K extends keyof FormState>(key: K, value: FormState[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const validate = () => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) next.name = "Please share your name so we know who to address.";
    if (!form.email.trim()) {
      next.email = "Please enter an email address for follow-up.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = "That doesn’t look like a complete email address yet.";
    }
    if (!form.brief.trim() || form.brief.trim().length < 12) {
      next.brief =
        "Write a couple of lines describing what you’re launching or what your team does by hand.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const buildBriefText = (refCode: string) => {
    const serviceName = selectedService ? selectedService.name : "Help me choose";
    return [
      `WOLVORA MEDIA — PROJECT BRIEF (${refCode})`,
      `========================================`,
      `Name: ${form.name.trim()}`,
      `Email: ${form.email.trim()}`,
      `Organisation: ${form.organisation.trim() || "Not specified"}`,
      `Selected service: ${serviceName}`,
      referredProject ? `Inspired by study: ${referredProject.title}` : null,
      contextPrompt && form.contextAnswer.trim()
        ? `${contextPrompt.label.replace(" (Optional)", "")}: ${form.contextAnswer.trim()}`
        : null,
      `Timeline: ${form.timeline}`,
      `Budget: ${form.budget}`,
      ``,
      `PROJECT BRIEF`,
      `-------------`,
      form.brief.trim(),
      ``,
      `Generated via Wolvora Media studio concept brief slip.`,
    ]
      .filter((line) => line !== null)
      .join("\n");
  };

  const triggerLocalDownload = (refCode: string) => {
    const content = buildBriefText(refCode);
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wolvora-project-brief-${refCode.toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");
    setErrorMessage("");
    const refCode = `WM-${Math.floor(100 + Math.random() * 899)}`;

    try {
      if (siteConfig.formEndpoint) {
        const res = await fetch(siteConfig.formEndpoint, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            refCode,
            ...form,
            serviceName: selectedService ? selectedService.name : "Help me choose",
          }),
        });
        if (!res.ok) {
          throw new Error("The form endpoint did not accept the submission.");
        }
      } else {
        // Studio concept build with no backend configured: generate & download completed brief locally
        await new Promise((r) => setTimeout(r, 350));
        triggerLocalDownload(refCode);
      }

      setGeneratedRef(refCode);
      setStatus("success");
    } catch (err) {
      // Keep every entered word intact on error
      setStatus("error");
      setErrorMessage(
        err instanceof Error
          ? `${err.message} Your typed notes have been preserved below — you can retry or download the brief directly.`
          : "Something interrupted the submission. Your notes are still intact below."
      );
    }
  };

  const serviceDisplay = selectedService
    ? selectedService.name
    : "Help me choose";

  const hasBackend = Boolean(siteConfig.formEndpoint);

  /* Live editable Project Slip component (reused desktop-right & mobile-before-submit) */
  const ProjectSlipCard = ({ className = "" }: { className?: string }) => (
    <aside
      aria-label="Live project brief summary slip"
      className={`rounded-2xl border-2 border-ink bg-ivory p-5 shadow-[6px_6px_0_#141311] ${className}`}
    >
      <div className="flex items-center justify-between border-b border-ink/15 pb-3">
        <span className="font-mono text-xs font-bold uppercase tracking-wider text-tangerine">
          Project slip · Live preview
        </span>
        <span className="font-mono text-[11px] text-ink-muted">
          Updates as you type
        </span>
      </div>

      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between gap-3 border-b border-ink/10 pb-2">
          <dt className="font-mono text-xs uppercase text-ink-muted">From</dt>
          <dd className="text-right font-semibold text-ink">
            {form.name.trim() || "Your name"}
            {form.organisation.trim() ? ` · ${form.organisation.trim()}` : ""}
          </dd>
        </div>

        <div className="flex justify-between gap-3 border-b border-ink/10 pb-2">
          <dt className="font-mono text-xs uppercase text-ink-muted">Service</dt>
          <dd className="text-right font-bold text-ultramarine">
            {serviceDisplay}
          </dd>
        </div>

        {referredProject && (
          <div className="flex justify-between gap-3 border-b border-ink/10 pb-2">
            <dt className="font-mono text-xs uppercase text-ink-muted">Reference</dt>
            <dd className="text-right font-semibold text-ink">
              Similar to {referredProject.title}
            </dd>
          </div>
        )}

        <div className="flex justify-between gap-3 border-b border-ink/10 pb-2">
          <dt className="font-mono text-xs uppercase text-ink-muted">Window</dt>
          <dd className="text-right font-medium text-ink">
            {form.timeline} · {form.budget}
          </dd>
        </div>

        <div>
          <dt className="font-mono text-xs uppercase text-ink-muted">Summary</dt>
          <dd className="mt-1 rounded-lg bg-ivory-deep/75 p-3 text-xs leading-relaxed text-ink">
            {form.brief.trim() ||
              "Your brief summary will appear here as soon as you start typing."}
          </dd>
        </div>
      </dl>
    </aside>
  );

  // Confirmation state
  if (status === "success") {
    return (
      <div
        role="status"
        className="mt-8 rounded-2xl border-2 border-ink bg-citron/35 p-6 shadow-[8px_8px_0_#141311] sm:p-10"
      >
        <div className="flex items-center gap-2.5">
          <CheckCircle2 className="h-7 w-7 text-ink" aria-hidden="true" />
          <span className="font-mono text-xs font-bold uppercase tracking-wider text-ink">
            Enquiry brief ready · Ref {generatedRef}
          </span>
        </div>

        <h2 className="font-editorial mt-3 text-3xl font-extrabold text-ink sm:text-4xl">
          {hasBackend
            ? "Your project brief has landed."
            : "Your completed project brief has been downloaded."}
        </h2>

        <p className="measure-prose mt-3 text-base leading-relaxed text-ink">
          <strong>Selected service:</strong> {serviceDisplay}
          {referredProject ? ` (inspired by ${referredProject.title})` : ""}.
        </p>

        <p className="measure-prose mt-2 text-base leading-relaxed text-ink-muted">
          {hasBackend
            ? "Next step: We review your brief against our scope map and reply with clarifying questions or a first-stage proposal."
            : "Because this is the studio concept build (no live form inbox configured yet), your formatted brief was saved straight to your device as a clean .txt file — ready to attach or paste once studio contact channels are connected."}
        </p>

        <div className="mt-6 flex flex-wrap gap-3">
          {!hasBackend && (
            <button
              type="button"
              onClick={() => triggerLocalDownload(generatedRef)}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-ink px-5 py-2 text-sm font-bold text-citron hover:bg-ultramarine hover:text-ivory"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download brief again</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full border-2 border-ink bg-ivory px-5 py-2 text-sm font-bold text-ink hover:bg-ivory-deep"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Edit or send another brief</span>
          </button>
          <Link
            href="/services/"
            className="inline-flex min-h-[46px] items-center gap-1.5 px-3 py-2 text-sm font-bold text-ink underline underline-offset-4 hover:text-ultramarine"
          >
            <span>Explore all 18 services</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-10 grid items-start gap-10 lg:grid-cols-12">
      {/* Main accessible brief form */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-6 rounded-2xl border-2 border-ink bg-ivory p-5 sm:p-8 lg:col-span-7"
      >
        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-3 rounded-xl border-2 border-ink bg-tangerine/25 p-4 text-sm text-ink"
          >
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <div>
              <strong className="block">Submission interrupted</strong>
              <span>{errorMessage}</span>
            </div>
          </div>
        )}

        {/* Context banner if coming from a specific case study */}
        {referredProject && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-ink/20 bg-ivory-deep px-4 py-3 text-xs">
            <span>
              Starting a project similar to{" "}
              <strong className="text-ink">{referredProject.title}</strong>
            </span>
            <button
              type="button"
              onClick={() => updateField("projectRef", "")}
              className="font-bold text-ultramarine underline"
            >
              Remove reference
            </button>
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="brief-name"
              className="block text-sm font-bold text-ink"
            >
              Your name <span className="text-tangerine">*</span>
            </label>
            <input
              id="brief-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "brief-name-err" : undefined}
              value={form.name}
              onChange={(e) => updateField("name", e.target.value)}
              placeholder="e.g. Priya Menon"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border-2 border-ink/25 bg-ivory px-3.5 py-2 text-base text-ink focus:border-ink"
            />
            {errors.name && (
              <p id="brief-name-err" className="mt-1 text-xs font-semibold text-[#B42318]">
                {errors.name}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="brief-email"
              className="block text-sm font-bold text-ink"
            >
              Work email <span className="text-tangerine">*</span>
            </label>
            <input
              id="brief-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "brief-email-err" : undefined}
              value={form.email}
              onChange={(e) => updateField("email", e.target.value)}
              placeholder="you@company.com"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border-2 border-ink/25 bg-ivory px-3.5 py-2 text-base text-ink focus:border-ink"
            />
            {errors.email && (
              <p id="brief-email-err" className="mt-1 text-xs font-semibold text-[#B42318]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="brief-org"
              className="block text-sm font-bold text-ink"
            >
              Organisation <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <input
              id="brief-org"
              name="organisation"
              type="text"
              autoComplete="organization"
              value={form.organisation}
              onChange={(e) => updateField("organisation", e.target.value)}
              placeholder="Brand, shop or studio name"
              className="mt-1.5 min-h-[48px] w-full rounded-xl border-2 border-ink/25 bg-ivory px-3.5 py-2 text-base text-ink focus:border-ink"
            />
          </div>

          <div>
            <label
              htmlFor="brief-service"
              className="block text-sm font-bold text-ink"
            >
              Service
            </label>
            <select
              id="brief-service"
              name="service"
              value={form.service}
              onChange={(e) => updateField("service", e.target.value)}
              className="mt-1.5 min-h-[48px] w-full rounded-xl border-2 border-ink/25 bg-ivory px-3.5 py-2 text-base text-ink focus:border-ink"
            >
              <option value="help-me-choose">Help me choose</option>
              {SERVICE_FAMILIES.map((fam) => (
                <optgroup key={fam.id} label={`${fam.index} · ${fam.name}`}>
                  {getServicesByFamily(fam.id).map((svc) => (
                    <option key={svc.slug} value={svc.slug}>
                      {svc.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic context-sensitive optional prompt */}
        {contextPrompt && (
          <div className="rounded-xl border border-ink/20 bg-ivory-deep/70 p-4">
            <label
              htmlFor="brief-context"
              className="block text-sm font-bold text-ink"
            >
              {contextPrompt.label}
            </label>
            <input
              id="brief-context"
              name="contextAnswer"
              type="text"
              value={form.contextAnswer}
              onChange={(e) => updateField("contextAnswer", e.target.value)}
              placeholder={contextPrompt.placeholder}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/25 bg-ivory px-3.5 py-2 text-sm text-ink"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="brief-notes"
            className="block text-sm font-bold text-ink"
          >
            Short project brief <span className="text-tangerine">*</span>
          </label>
          <textarea
            id="brief-notes"
            name="brief"
            rows={4}
            required
            aria-invalid={Boolean(errors.brief)}
            aria-describedby={errors.brief ? "brief-notes-err" : undefined}
            value={form.brief}
            onChange={(e) => updateField("brief", e.target.value)}
            placeholder="Tell us what you’re launching, what problem you want solved, or what your team is currently tracking manually…"
            className="mt-1.5 w-full rounded-xl border-2 border-ink/25 bg-ivory px-3.5 py-2.5 text-base text-ink focus:border-ink"
          />
          {errors.brief && (
            <p id="brief-notes-err" className="mt-1 text-xs font-semibold text-[#B42318]">
              {errors.brief}
            </p>
          )}
        </div>

        {/* Optional Timeline & Budget */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="brief-timeline"
              className="block text-sm font-bold text-ink"
            >
              Timeline <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <select
              id="brief-timeline"
              value={form.timeline}
              onChange={(e) => updateField("timeline", e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/25 bg-ivory px-3 py-2 text-sm text-ink"
            >
              <option value="Still exploring">Still exploring</option>
              <option value="Within 2–4 weeks">Within 2–4 weeks</option>
              <option value="Next 1–2 months">Next 1–2 months</option>
              <option value="This quarter">This quarter</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="brief-budget"
              className="block text-sm font-bold text-ink"
            >
              Budget range <span className="font-normal text-ink-muted">(optional)</span>
            </label>
            <select
              id="brief-budget"
              value={form.budget}
              onChange={(e) => updateField("budget", e.target.value)}
              className="mt-1.5 min-h-[46px] w-full rounded-xl border border-ink/25 bg-ivory px-3 py-2 text-sm text-ink"
            >
              <option value="Still exploring">Still exploring</option>
              <option value="Starter sprint / pilot">Starter sprint / pilot</option>
              <option value="Full campaign or build">Full campaign or build</option>
              <option value="Ongoing partnership">Ongoing partnership</option>
            </select>
          </div>
        </div>

        {/* Mobile live project summary placed right before submission */}
        <div className="lg:hidden">
          <ProjectSlipCard />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-ink/12 pt-5">
          <button
            type="submit"
            disabled={status === "submitting"}
            className="inline-flex min-h-[54px] items-center gap-2 rounded-full border-2 border-ink bg-tangerine px-7 py-3 text-base font-extrabold text-ink shadow-[4px_4px_0_#141311] transition-colors hover:bg-citron disabled:opacity-60"
          >
            {hasBackend ? (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "submitting" ? "Sending brief…" : "Send project brief"}
                </span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>
                  {status === "submitting"
                    ? "Preparing brief…"
                    : "Download project brief"}
                </span>
              </>
            )}
          </button>

          <p className="max-w-xs text-xs text-ink-muted">
            {hasBackend
              ? "Read our Privacy notes to see how we handle your brief."
              : "Concept build mode: generates your formatted project brief locally on your device — no data leaves your browser."}
          </p>
        </div>
      </form>

      {/* Desktop right rail: orange play key photo + live editable project slip */}
      <div className="hidden space-y-6 lg:sticky lg:top-24 lg:col-span-5 lg:block">
        <div className="overflow-hidden rounded-2xl border-2 border-ink bg-ivory-deep">
          <img
            src="/images/contact-playkey.webp"
            srcSet="/images/contact-playkey-sm.webp 720w, /images/contact-playkey.webp 1152w"
            sizes="40vw"
            alt="Macro photograph of a translucent tangerine-orange acrylic triangular play button resting beside a blank cotton-paper project slip and drafting pen"
            width={1152}
            height={864}
            loading="eager"
            className="aspect-[4/3] w-full object-cover"
          />
          <p className="border-t border-ink/15 bg-ivory px-4 py-2.5 text-xs text-ink-muted">
            One shared slip — whether you’re briefing a launch or replacing a spreadsheet.
          </p>
        </div>

        <ProjectSlipCard />
      </div>
    </div>
  );
}
