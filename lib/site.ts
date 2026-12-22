export const site = {
  name: "Vanessa Lessa",
  profession: "Nutricionista",
  title: "Vanessa Lessa | Nutricionista em Salvador e on-line",
  // TODO: confirmar o WhatsApp exato com a Vanessa. O link público da bio do
  // Instagram (@vanessalessanutri) é o Linktree abaixo; o número direto não
  // foi confirmado, então os CTAs apontam para o link real de agendamento.
  phone: "",
  displayPhone: "linktr.ee/vanessalessanutri",
  contactUrl: "https://linktr.ee/vanessalessanutri",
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
