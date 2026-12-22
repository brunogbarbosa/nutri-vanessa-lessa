import Image from "next/image";
import { Hero } from "@/components/hero";
import { Essence } from "@/components/essence";
import { Process } from "@/components/process";
import { AboutVanessa } from "@/components/about-vanessa";
import { MotionDirector } from "@/components/motion-director";
import { ValuesMarquee } from "@/components/values-marquee";
import { Header } from "@/components/site-interactions";
import { FAQSection } from "@/components/faq-section";
import { ArrowUpRight, InstagramIcon, LeafIcon, Monogram, WhatsappIcon } from "@/components/icons";
import { site, whatsappLink } from "@/lib/site";

const consultationLinks = [
  {
    label: "Agendamento",
    title: "Marcar consulta",
    text: "Use o link de agendamento para falar com a Vanessa, consultar a disponibilidade e combinar um horário em Salvador ou on-line.",
    cta: "Consultar horários",
    href: whatsappLink(),
    Icon: WhatsappIcon,
  },
  {
    label: "Informações",
    title: "Tirar dúvidas",
    text: "Pergunte sobre valores, atendimento em Salvador ou on-line e como funciona a primeira consulta.",
    cta: "Perguntar antes de agendar",
    href: whatsappLink("Olá, Vanessa! Gostaria de saber mais sobre valores e formatos de atendimento da consulta de nutrição."),
    Icon: ArrowUpRight,
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <Essence />
        <ValuesMarquee />
        <Process />
        <AboutVanessa />

        <section className="journey-section" id="primeiro-passo" tabIndex={-1} aria-labelledby="journey-heading">
          <div className="section-shell">
            <div className="section-kicker" data-reveal><span>04 / CONSULTA</span></div>
            <div className="journey-heading">
              <h2 id="journey-heading" data-reveal>Consulta <em>nutricional</em></h2>
              <p data-reveal>Você pode marcar um horário em Salvador ou on-line, ou conversar sobre a consulta antes de agendar.</p>
            </div>
            <div className="journey-grid">
              {consultationLinks.map(({ label, title, text, cta, href, Icon }) => (
                <article key={label} data-reveal>
                  <div className="location-top"><span>{label}</span><Icon /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="text-link" href={href} target="_blank" rel="noopener noreferrer">
                    {cta}<ArrowUpRight />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="editorial-pause" aria-labelledby="pause-heading">
          <div className="pause-photo">
            <Image src="/images/vanessa-editorial.png" alt="Vanessa Lessa sorrindo, de blusa escura, em ambiente com vista para o mar" fill sizes="(max-width: 700px) 100vw, 52vw" />
          </div>
          <div className="pause-shade" aria-hidden="true" />
          <div className="pause-copy" data-reveal>
            <LeafIcon />
            <h2 id="pause-heading">Liberdade à mesa,<br />cuidado com <em>a saúde.</em></h2>
          </div>
        </section>

        <FAQSection />

        <section className="contact-section" id="contato" tabIndex={-1} aria-labelledby="contact-heading">
          <div className="contact-orbits" aria-hidden="true"><span /><span /><span /></div>
          <div className="section-shell contact-inner" data-reveal>
            <span className="eyebrow">VANESSA LESSA · NUTRICIONISTA</span>
            <h2 id="contact-heading">Vamos<br /><em>conversar?</em></h2>
            <p>Agende sua consulta em Salvador ou on-line pelo link de agendamento.</p>
            <a className="button button-light" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              Agendar consulta <span className="button-icon"><ArrowUpRight /></span>
            </a>
            <a className="contact-number" href={whatsappLink()} target="_blank" rel="noopener noreferrer">
              <WhatsappIcon /> {site.displayPhone}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <div className="footer-main">
          <a className="brand" href="#inicio">
            <Monogram />
            <span><strong>{site.name}</strong>{" "}<small>{site.profession}</small></span>
          </a>
          <a className="footer-instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">
            <InstagramIcon /> {site.instagramHandle} <ArrowUpRight />
          </a>
        </div>
        <div className="footer-wordmark" aria-hidden="true">VANESSA LESSA</div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} {site.name}</span>
          <a href="#inicio">VOLTAR AO TOPO ↑</a>
        </div>
      </footer>

      <a className="floating-whatsapp" href={whatsappLink()} target="_blank" rel="noopener noreferrer" aria-label="Agendar consulta com Vanessa Lessa">
        <WhatsappIcon /><span>Vamos conversar</span>
      </a>
      <MotionDirector />
    </>
  );
}
