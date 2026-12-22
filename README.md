# Vanessa Lessa | Nutricionista

Site editorial da nutricionista Vanessa Lessa (@vanessalessanutri), em Next.js (App Router), React e TypeScript. Atendimento em Salvador/BA e on-line, voltado a mulheres 35+, com foco em intestino, saúde metabólica e lipedema.

## Desenvolvimento

```bash
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy na Vercel

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente; `vercel.json` já incluído).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL` com o domínio final para metadados absolutos.
3. Faça o deploy de produção a partir da branch `main`.

## Pendências antes de divulgar

- **WhatsApp direto**: o número não foi confirmado. Os CTAs apontam para o link real de agendamento da bio do Instagram (https://linktr.ee/vanessalessanutri). Ao confirmar o número, preencha `phone`/`displayPhone` em `lib/site.ts` (há um TODO no arquivo) e os CTAs passam a abrir o WhatsApp com mensagem pronta.
- **CRN e endereço do consultório**: não constam no perfil público consultado e por isso não aparecem no site. Confirmar com a Vanessa antes de publicar.

Conteúdo baseado apenas no perfil público do Instagram consultado em 22/12/2026. Sem promessas de resultado, preços ou credenciais não confirmadas.
