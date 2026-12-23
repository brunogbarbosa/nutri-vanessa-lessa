export const site = {
  name: "Vanessa Lessa",
  profession: "Nutricionista",
  title: "Vanessa Lessa | Nutricionista em Salvador e on-line",
  phone: "5571983170445",
  displayPhone: "+55 (71) 98317-0445",
  contactUrl: "https://wa.me/5571983170445",
  instagram: "https://www.instagram.com/vanessalessanutri/",
  instagramHandle: "@vanessalessanutri",
  description:
    "Vanessa Lessa, nutricionista em Salvador e on-line. Nutrição para mulheres 35+: intestino, saúde metabólica e lipedema, com foco em saúde, longevidade e peso saudável.",
};

export function whatsappLink(
  message = "Olá, Vanessa! Gostaria de agendar uma consulta de nutrição. Quais horários estão disponíveis?",
) {
  if (!site.phone) return site.contactUrl;
  return `https://wa.me/${site.phone}?text=${encodeURIComponent(message)}`;
}
