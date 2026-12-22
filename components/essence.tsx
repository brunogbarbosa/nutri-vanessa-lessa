import { ArrowUpRight, LeafIcon, MotionIcon } from "./icons";
import styles from "./essence.module.css";

const focuses = [
  { title: "Saúde intestinal", detail: "Cuidado com o intestino como parte central da saúde e do bem-estar.", Icon: LeafIcon },
  { title: "Saúde metabólica", detail: "Acompanhamento nutricional voltado à saúde metabólica e ao peso saudável.", Icon: MotionIcon },
  { title: "Lipedema", detail: "Nutrição como parte do cuidado de mulheres que convivem com o lipedema.", Icon: LeafIcon },
];

export function Essence() {
  return (
    <section className={styles.section} id="filosofia" tabIndex={-1} aria-labelledby="essence-heading">
      <div className="section-kicker" data-reveal><span>01 / A ESSÊNCIA</span></div>
      <div className={styles.content}>
        <div className={styles.intro}>
          <span className={styles.symbol} data-reveal><LeafIcon /></span>
          <h2 id="essence-heading" data-reveal="up">Saúde e longevidade<br />para a mulher <em>35+.</em></h2>
          <p className={styles.note} data-reveal>Depois dos 35, o corpo muda — e a alimentação acompanha essa fase com cuidado, sem terrorismo nutricional.</p>
        </div>
        <div className={styles.details}>
          <p className={styles.lead} data-reveal>Focos do atendimento</p>
          {focuses.map(({ title, detail, Icon }) => (
            <div className={styles.focus} data-reveal key={title}>
              <span className={styles.icon}><Icon /></span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </div>
          ))}
          <a className="text-link" href="#como-funciona" data-reveal>Veja como agendar <ArrowUpRight /></a>
        </div>
      </div>
    </section>
  );
}
