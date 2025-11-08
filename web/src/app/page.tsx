"use client";

import { FormEvent, useState } from "react";

import SectionCard from "@/components/SectionCard";
import {
  DEFAULT_PRODUCT_INFO,
  ProductInfo,
  SalesKit,
  buildSalesKit,
} from "@/lib/agent";

type EditableDeliverable = { id: string; value: string };

const formatLabels: Record<ProductInfo["format"], string> = {
  course: "Course",
  template: "Template Pack",
  membership: "Membership",
  coaching: "Coaching / Program",
  bundle: "Bundle",
};

const toneLabels: Record<ProductInfo["tone"], string> = {
  bold: "Bold & direct",
  warm: "Warm & relational",
  analytical: "Analytical & data-backed",
};

function toEditableDeliverables(deliverables: string[]): EditableDeliverable[] {
  return deliverables.map((deliverable, index) => ({
    id: `${index}-${deliverable}`,
    value: deliverable,
  }));
}

export default function Home() {
  const [product, setProduct] = useState<ProductInfo>(DEFAULT_PRODUCT_INFO);
  const [deliverables, setDeliverables] = useState<EditableDeliverable[]>(
    toEditableDeliverables(DEFAULT_PRODUCT_INFO.deliverables),
  );
  const [kit, setKit] = useState<SalesKit>(() =>
    buildSalesKit(DEFAULT_PRODUCT_INFO),
  );
  const [isGenerating, setIsGenerating] = useState(false);
  const [htmlCopied, setHtmlCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsGenerating(true);
    const sanitizedDeliverables = deliverables
      .map((item) => item.value.trim())
      .filter(Boolean);
    const updatedProduct: ProductInfo = {
      ...product,
      deliverables: sanitizedDeliverables.length
        ? sanitizedDeliverables
        : DEFAULT_PRODUCT_INFO.deliverables,
    };

    const nextKit = buildSalesKit(updatedProduct);
    setKit(nextKit);
    setProduct(updatedProduct);
    setIsGenerating(false);
    setDownloaded(false);
  };

  const handleCopyLandingPage = async () => {
    try {
      await navigator.clipboard.writeText(kit.landingPageHtml);
      setHtmlCopied(true);
      setTimeout(() => setHtmlCopied(false), 2400);
    } catch (error) {
      console.error("Failed to copy landing page HTML", error);
    }
  };

  const handleDownload = () => {
    const content = [
      `# ${kit.hero.headline}`,
      "",
      `Tagline: ${kit.tagline}`,
      "",
      "## Value Stack",
      ...kit.valueStack.map((item) => `- ${item}`),
      "",
      "## Launch Timeline",
      ...kit.launchTimeline.map(
        (item) => `- ${item.day}: ${item.focus} — ${item.message}`,
      ),
      "",
      "## Email",
      "```",
      kit.email,
      "```",
      "",
      "## Social Posts",
      ...kit.socialPosts.map(
        (post) => `### ${post.platform}\n${post.content}\n`,
      ),
      "",
      "## Checkout Flow",
      ...kit.checkoutFlow.map((step, index) => `${index + 1}. ${step}`),
      "",
      "## Upsell Ideas",
      ...kit.upsellIdeas.map((idea) => `- ${idea}`),
    ].join("\n");

    const blob = new Blob([content], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${kit.hero.headline.replace(/\s+/g, "-")}-launch-kit.md`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2400);
  };

  const updateDeliverable = (id: string, value: string) => {
    setDeliverables((current) =>
      current.map((item) => (item.id === id ? { ...item, value } : item)),
    );
  };

  const addDeliverable = () => {
    setDeliverables((current) => [
      ...current,
      { id: crypto.randomUUID(), value: "" },
    ]);
  };

  const removeDeliverable = (id: string) => {
    setDeliverables((current) => current.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 py-16 text-white">
      <main className="mx-auto flex max-w-6xl flex-col gap-10 px-6">
        <header className="rounded-3xl border border-white/10 bg-white/[0.03] p-10 backdrop-blur-xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-zinc-400">
            Monetize in one click
          </p>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">
            Agentic Launch Architect for Digital Products
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-zinc-300">
            Drop in your product essentials and generate a conversion-ready
            landing page, email sequence, social rollout, and checkout plan in a
            single click. This agent stitches together everything you need to go
            live today.
          </p>
        </header>

        <section className="grid grid-cols-1 gap-8 xl:grid-cols-5">
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md xl:col-span-2"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-white">
                Product blueprint
              </h2>
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-wide text-zinc-300">
                Agent input
              </span>
            </div>
            <fieldset className="space-y-4">
              <label className="block text-sm font-medium text-zinc-200">
                Product name
                <input
                  required
                  value={product.name}
                  onChange={(event) =>
                    setProduct((current) => ({
                      ...current,
                      name: event.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Launch Vault"
                />
              </label>
              <label className="block text-sm font-medium text-zinc-200">
                Single sentence mission
                <textarea
                  required
                  value={product.mission}
                  onChange={(event) =>
                    setProduct((current) => ({
                      ...current,
                      mission: event.target.value,
                    }))
                  }
                  rows={3}
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Show creators how to turn a raw idea into a sellable digital product in one afternoon."
                />
              </label>
              <label className="block text-sm font-medium text-zinc-200">
                Primary audience
                <input
                  required
                  value={product.audience}
                  onChange={(event) =>
                    setProduct((current) => ({
                      ...current,
                      audience: event.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Busy creators needing to ship and sell faster"
                />
              </label>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                <label className="block text-sm font-medium text-zinc-200">
                  Price (USD)
                  <input
                    required
                    type="number"
                    min={1}
                    value={product.price}
                    onChange={(event) =>
                      setProduct((current) => ({
                        ...current,
                        price: Number(event.target.value),
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                    placeholder="97"
                  />
                </label>
                <label className="block text-sm font-medium text-zinc-200">
                  Product format
                  <select
                    value={product.format}
                    onChange={(event) =>
                      setProduct((current) => ({
                        ...current,
                        format: event.target.value as ProductInfo["format"],
                      }))
                    }
                    className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  >
                    {Object.entries(formatLabels).map(([value, label]) => (
                      <option className="bg-black" key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="block text-sm font-medium text-zinc-200">
                Signature promise
                <input
                  required
                  value={product.keyBenefit}
                  onChange={(event) =>
                    setProduct((current) => ({
                      ...current,
                      keyBenefit: event.target.value,
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="Launch a revenue-ready product in 60 minutes."
                />
              </label>
              <label className="block text-sm font-medium text-zinc-200">
                Brand voice
                <select
                  value={product.tone}
                  onChange={(event) =>
                    setProduct((current) => ({
                      ...current,
                      tone: event.target.value as ProductInfo["tone"],
                    }))
                  }
                  className="mt-2 w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2.5 text-sm text-white focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                >
                  {Object.entries(toneLabels).map(([value, label]) => (
                    <option className="bg-black" key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <fieldset className="space-y-3">
                <legend className="text-sm font-medium text-zinc-200">
                  Deliverables
                </legend>
                <p className="text-xs text-zinc-400">
                  List everything buyers get. The agent builds the value stack
                  from here.
                </p>
                <div className="space-y-2">
                  {deliverables.map((deliverable, index) => (
                    <div
                      key={deliverable.id}
                      className="flex items-center gap-2"
                    >
                      <input
                        value={deliverable.value}
                        onChange={(event) =>
                          updateDeliverable(deliverable.id, event.target.value)
                        }
                        placeholder={`Deliverable ${index + 1}`}
                        className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-2 text-sm text-white placeholder:text-zinc-500 focus:border-white focus:outline-none focus:ring-2 focus:ring-white/30"
                      />
                      <button
                        type="button"
                        onClick={() => removeDeliverable(deliverable.id)}
                        className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-300 transition hover:border-red-400 hover:text-red-300 disabled:opacity-30"
                        disabled={deliverables.length <= 1}
                      >
                        &times;
                      </button>
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addDeliverable}
                  className="rounded-lg border border-dashed border-white/20 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/60 hover:bg-white/10"
                >
                  + Add deliverable
                </button>
              </fieldset>
            </fieldset>
            <button
              type="submit"
              className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-semibold uppercase tracking-widest text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isGenerating}
            >
              {isGenerating ? "Generating..." : "Generate launch kit"}
            </button>
          </form>

          <div className="space-y-6 xl:col-span-3">
            <div className="flex flex-col gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-md md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.25em] text-zinc-400">
                  One-click sales kit
                </p>
                <h2 className="mt-3 text-2xl font-semibold text-white">
                  {kit.hero.headline}
                </h2>
                <p className="mt-2 max-w-xl text-sm text-zinc-300">
                  {kit.hero.subheadline}
                </p>
              </div>
              <div className="flex flex-col gap-3 md:w-44">
                <button
                  onClick={handleDownload}
                  type="button"
                  className="rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/40 hover:bg-white/15"
                >
                  {downloaded ? "Launch kit saved ✓" : "Download sales kit"}
                </button>
                <button
                  onClick={handleCopyLandingPage}
                  type="button"
                  className="rounded-xl border border-white/15 bg-black/50 px-4 py-2 text-xs font-semibold uppercase tracking-wide text-white transition hover:border-white/40 hover:bg-black/60"
                >
                  {htmlCopied
                    ? "Landing page copied ✓"
                    : "Copy landing page HTML"}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <SectionCard
                title="Value stack"
                description="Everything your buyer unlocks the moment they purchase."
              >
                <ul className="list-disc space-y-2 pl-4">
                  {kit.valueStack.map((value) => (
                    <li key={value}>{value}</li>
                  ))}
                </ul>
              </SectionCard>
              <SectionCard
                title="Pricing architecture"
                description="Anchored offer structure ready to drop into your checkout."
              >
                <ul className="space-y-2">
                  <li>{kit.priceVariant.anchor}</li>
                  <li>{kit.priceVariant.main}</li>
                  <li>{kit.priceVariant.fastAction}</li>
                </ul>
                <div className="pt-4">
                  <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                    Prebuilt payment links
                  </p>
                  <ul className="mt-2 space-y-1 text-xs text-zinc-300">
                    {kit.paymentLinks.map((link) => (
                      <li key={link.label}>
                        {link.label} → {link.url}
                      </li>
                    ))}
                  </ul>
                </div>
              </SectionCard>
            </div>

            <SectionCard
              title="Launch runway"
              description="Timeline and touchpoints to drive urgency from first tease to cart close."
            >
              <ul className="space-y-2">
                {kit.launchTimeline.map((entry) => (
                  <li key={entry.day} className="rounded-xl bg-white/5 p-3">
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      {entry.day} • {entry.focus}
                    </p>
                    <p className="mt-1 text-sm text-white">{entry.message}</p>
                  </li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard
              title="Email drop"
              description="Plug-and-send launch email with checklist callouts."
            >
              <pre className="overflow-x-auto whitespace-pre-wrap rounded-xl bg-black/40 p-4 text-xs leading-relaxed text-zinc-200">
                {kit.email}
              </pre>
            </SectionCard>

            <SectionCard
              title="Social rollout"
              description="Native-ready posts to cover every surface area."
            >
              <div className="space-y-3">
                {kit.socialPosts.map((post) => (
                  <div
                    key={post.platform}
                    className="rounded-2xl bg-white/5 p-4 text-sm text-white"
                  >
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      {post.platform}
                    </p>
                    <p className="mt-2 whitespace-pre-wrap text-sm">
                      {post.content}
                    </p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Conversion infrastructure"
              description="Follow this exact system to make the checkout experience instant."
            >
              <ol className="list-decimal space-y-2 pl-4">
                {kit.checkoutFlow.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Success metrics to watch
                </p>
                <ul className="mt-2 space-y-1">
                  {kit.metrics.map((metric) => (
                    <li key={metric.name}>
                      <span className="font-semibold">{metric.name}:</span>{" "}
                      {metric.goal}
                    </li>
                  ))}
                </ul>
              </div>
            </SectionCard>

            <SectionCard
              title="Trust build"
              description="De-risk the purchase with a guarantee and instant answers."
            >
              <div className="rounded-2xl bg-emerald-500/10 p-4 text-emerald-200">
                <p className="text-sm font-semibold uppercase tracking-wide">
                  Guarantee
                </p>
                <p className="mt-2 text-sm text-white">{kit.guarantee}</p>
              </div>
              <div className="space-y-3">
                {kit.faq.map((item) => (
                  <div key={item.question}>
                    <p className="text-xs uppercase tracking-wide text-zinc-400">
                      {item.question}
                    </p>
                    <p className="mt-1 text-sm text-white">{item.answer}</p>
                  </div>
                ))}
              </div>
            </SectionCard>

            <SectionCard
              title="Scale plays"
              description="Extend the offer with upsells, bonuses, and momentum loops."
            >
              <ul className="list-disc space-y-2 pl-4">
                {kit.upsellIdeas.map((idea) => (
                  <li key={idea}>{idea}</li>
                ))}
              </ul>
            </SectionCard>

            <SectionCard
              title="Ready-to-paste landing page"
              description="Drop this HTML into Super, Framer, Webflow, or straight into Vercel."
            >
              <pre className="overflow-x-auto whitespace-pre bg-black/40 p-4 text-xs text-zinc-200">
{kit.landingPageHtml}
              </pre>
            </SectionCard>
          </div>
        </section>
      </main>
    </div>
  );
}
