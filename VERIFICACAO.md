# Verificação

- `npm ci`, `npm run build` e `npm run typecheck` executados localmente na criação do projeto (22/12/2026), sem erros.
- Prints do hero em desktop (1440×900) e mobile (390×844) inspecionados: nav sem sombra/faixa escura no topo, rosto livre, CTA visível.
- `scripts/verify-site.cjs` + workflow `.github/workflows/verify.yml` rodam a revisão responsiva completa (viewports, contraste do hero, teclado, menu, FAQ, axe) no GitHub Actions a cada push.
- Grep sem sobras de identidades anteriores no código.
