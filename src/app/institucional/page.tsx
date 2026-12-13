import { ArrowRight, HeartHandshake, ShieldCheck, Truck } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { getUnits } from "@/lib/data";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Institucional",
  description:
    "Conheça a Real Móveis Eletro: móveis, eletrodomésticos e colchões em Junqueirópolis e região, com entrega e montagem na região. Página institucional de demonstração, com empresa fictícia.",
  alternates: { canonical: "/institucional" },
};

const timeline = [
  {
    marker: "01",
    title: "A primeira loja",
    text: "Uma loja de móveis em Junqueirópolis, com um princípio simples: preço justo e palavra cumprida.",
  },
  {
    marker: "02",
    title: "Chegam os eletrodomésticos",
    text: "A loja passa a vender também geladeiras, fogões e TVs.",
  },
  {
    marker: "03",
    title: "Parcelamento na loja",
    text: "Parcelamento conversado na loja, para caber no bolso de cada casa.",
  },
  {
    marker: "04",
    title: "Unidades no catálogo",
    text: "Páginas de unidades em cidades da região: Adamantina, Dracena, Tupi Paulista, Pacaembu e Flórida Paulista, apresentadas como demonstração.",
  },
  {
    marker: "05",
    title: "Atendimento de bairro",
    text: "O atendimento continua próximo, com endereço, horário e WhatsApp de cada unidade.",
  },
  {
    marker: "06",
    title: "Hoje, nesta demonstração",
    text: "Uma apresentação de móveis, eletro e colchões para as casas da região, com entrega e montagem na região.",
  },
];

const valores = [
  {
    icon: Truck,
    title: "Entrega e montagem na região",
    text: "Levamos e montamos na sua casa, na região atendida.",
  },
  {
    icon: HeartHandshake,
    title: "Parcele suas compras",
    text: "Parcelamento no cartão ou em condições conversadas na loja, de pessoa para pessoa.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia local",
    text: "Assistência e garantia resolvidas na sua cidade, com a cara do vendedor que te atendeu.",
  },
];

export default async function InstitucionalPage() {
  const units = await getUnits();
  const flagship = units.find((u) => u.isFlagship) ?? units[0];

  return (
    <>
      <SiteHeader overlay />
      <WhatsAppFloat phone={flagship?.phone ?? "5518999990110"} />

      <main>
        {/* HERO */}
        <section className="relative flex min-h-[70svh] items-end overflow-hidden bg-ink text-white">
          <div className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/loja-2.jpg"
              alt="Móveis em exposição na Real Móveis Eletro"
              className="h-full w-full object-cover opacity-45"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/30" />
          </div>
          <div className="relative mx-auto w-full max-w-6xl px-4 pb-16 pt-32 sm:px-6">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-gold">
                Institucional
              </p>
              <h1 className="display-tight mt-4 text-5xl sm:text-7xl">
                Palavra cumprida,
                <br />
                <span className="text-brand">perto de você</span>
              </h1>
              <p className="mt-6 max-w-xl leading-relaxed text-white/70">
                Uma loja de móveis e eletro em Junqueirópolis e região. Nesta
                demonstração, cada unidade tem endereço, horário e WhatsApp.
              </p>
            </Reveal>
          </div>
        </section>

        {/* TIMELINE */}
        <section className="texture-grid mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
          <Reveal>
            <h2 className="display-tight text-4xl text-ink sm:text-5xl">
              Linha do tempo
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink/50">
              História fictícia de demonstração, sem anos ou números de uma empresa
              real.
            </p>
          </Reveal>
          <div className="relative mt-14">
            <div className="absolute left-[19px] top-0 h-full w-px bg-ink/15 sm:left-1/2" />
            <div className="space-y-12">
              {timeline.map((t, i) => (
                <Reveal key={t.marker} delay={0.05}>
                  <div
                    className={`relative flex flex-col gap-4 sm:flex-row sm:items-center ${
                      i % 2 === 1 ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    <div className={`sm:w-1/2 ${i % 2 === 1 ? "sm:pl-14" : "sm:pr-14 sm:text-right"}`}>
                      <span className="display-tight text-4xl text-brand sm:text-5xl">
                        {t.marker}
                      </span>
                      <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-ink">
                        {t.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-relaxed text-ink/60 sm:inline-block">
                        {t.text}
                      </p>
                    </div>
                    <span className="absolute left-[11px] top-1.5 h-[18px] w-[18px] rounded-full border-4 border-paper bg-brand sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2" />
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* VALORES */}
        <section className="bg-cream py-20 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <Reveal>
              <h2 className="display-tight max-w-2xl text-4xl text-ink sm:text-5xl">
                O que não muda <span className="text-brand">no atendimento</span>
              </h2>
            </Reveal>
            <div className="mt-12 grid gap-5 sm:grid-cols-3">
              {valores.map((v, i) => (
                <Reveal key={v.title} delay={i * 0.08}>
                  <div className="h-full rounded-2xl border border-ink/8 bg-white p-6 shadow-card">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand/10 text-brand">
                      <v.icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold uppercase tracking-tight text-ink">
                      {v.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{v.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="texture-dots bg-ink py-20 text-white">
          <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
            <Reveal>
              <h2 className="display-tight mx-auto max-w-3xl text-4xl sm:text-5xl">
                Passe na loja. O café é por nossa conta.
              </h2>
              <Link
                href="/unidades"
                className="group mt-8 inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 font-display text-base font-bold uppercase tracking-wide text-white transition-all hover:-translate-y-0.5 hover:bg-brand-dark"
              >
                Encontre a unidade mais próxima
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
            </Reveal>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
