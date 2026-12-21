# App-Home

<p align="center">
  <img src="https://www.controleonline.com/wp-content/uploads/2018/09/logo_cc_sembranco.svg" alt="Controle Online" width="320" />
</p>

<p align="center">
  <a href="https://www.controleonline.com/">
    <img src="https://img.shields.io/badge/Site%20institucional-controleonline.com.br-0B6B3A?style=for-the-badge" alt="Site institucional" />
  </a>
  <a href="https://github.com/sponsors/controleonline">
    <img src="https://img.shields.io/badge/Doa%C3%A7%C3%A3o-GitHub%20Sponsors-FF5E3A?style=for-the-badge" alt="Doação" />
  </a>
  <a href="https://github.com/ControleOnline/api-community/wiki">
    <img src="https://img.shields.io/badge/API%20wiki-hub%20do%20backend-5C4D7D?style=for-the-badge" alt="API wiki" />
  </a>
  <a href="https://ajuda.controleonline.com/">
    <img src="https://img.shields.io/badge/Documenta%C3%A7%C3%A3o%20para%20clientes-ajuda.controleonline.com-2F855A?style=for-the-badge" alt="Documentação para clientes" />
  </a>
</p>

## 💬 Comunidade de developers

Entre no grupo **Controle Online - Developers** no WhatsApp (comunidade Controle Online) para tirar dúvidas, trocar ideias e contribuir: **[entrar no grupo](https://chat.whatsapp.com/EjMN2VQ8jnf2J02FYtzitq)**

## Home do app-community

Esta wiki é a porta de entrada técnica do `app-community`.

### Acesso rápido

| Destino | Link |
| --- | --- |
| Site institucional | https://www.controleonline.com/ |
| Doação | https://github.com/sponsors/controleonline |
| Projeto pai | https://github.com/ControleOnline/app-community |
| Wiki da API | https://github.com/ControleOnline/api-community/wiki |
| Documentação para clientes | https://ajuda.controleonline.com/ |
| read.me | https://read.me/ |
| Linkra | https://linkra.co/ |

## Qualidade e smoke tests

| Página | O que documenta |
| --- | --- |
| [Smokes por tela](Smokes-por-tela) | Um spec por tela contra dev/staging publicados: capturas desktop/celular, textos suspeitos; usado pelo QA, Design/UX, Documentador e pelo job de staging |
| [Smoke Test Flows](Smoke-Test-Flows) | Catálogo canônico de fluxos de negócio (`fluxo: <id>`), gate de evidência visual completa (prints por etapa) e regras de uso para QA/Developer |
| [Índice central de fluxos](Smoke-Test-Flows) | Entrada obrigatória para humanos e QA; cada fluxo aponta para sua página wiki de referência |
| [Smoke helpers — device-configuracao](Smoke-Helpers-Device-Configuracao) | Biblioteca reutilizável: login ADMIN, DeviceConfig PDV/DISPLAY/PRINT, switchApp POS/PPC/CHECKOUT; `fluxo: device-configuracao`, flowchartIds [1] |
| [Flowchart 1 — Venda / produção (E2E Smokes)](Flowchart-1-Venda-Producao-E2E-Smokes) | Programa de smokes E2E amarrados ao flowchart admin id=1 (`sales-production`): jornadas, app_type (domínio), manifesto e filhas (#601) |

Espelho da skill: [agents-brain-community smoke-test-flows.md](https://github.com/ControleOnline/agents-brain-community/blob/d9e6bbfc957bf88888341e8bdc589d99419fe0e4/agents/skills/shared/quality/smoke-test-flows.md).

## Ambiente de desenvolvimento e CI

| Página | O que documenta |
| --- | --- |
| [CI e runtime Node](ci-node-runtime) | Versão Node 20 obrigatória; alinhamento Scrutinizer e workflows |
| [Production deploy gate](production-deploy-gate) | Job 1.5 · Require staging checks: exact/ancestor/fallback antes de publicar master |
| [Staging web — app_type (domínio) ADMIN](staging-web-app-type-admin) | Homologação em `staging.controleonline.com` publica ADMIN (`ftp_product=admin`); contrato em `deploy.yml` + `resolveAppDomain.test.js` (#717) |
| [Cielo PDV deploy — version/versionCode](cielo-pdv-deploy-versioning) | Fórmula posicional `(MAJOR*10000)+(MINOR*100)+PATCH`; atualização simultânea de `expo.version` e `expo.android.versionCode` no workflow Cielo PDV Lave-Go Staging |

## Manager / temas

| Página | O que documenta |
| --- | --- |
| [Theme Manager — tema da empresa selecionada](https://github.com/ControleOnline/ui-layout/wiki/Theme-Manager-Empresa-Selecionada) | ui-layout: um tema por `currentCompany`, sem `GET /themes` coleção (#691) |

## Submódulos do app

Use esta wiki como home padrão para todos os submódulos do `app-community`.

- [ui-manager](ui-manager)
- [ui-crm](ui-crm)
- [ui-shop](ui-shop)
- [ui-orders](ui-orders)
- [ui-logistic](ui-logistic)
- [ui-ppc](ui-ppc)
- [ui-products](ui-products)
- [ui-people](ui-people)
- [ui-users](ui-users)
- [ui-accounting](ui-accounting)
- [ui-config](ui-config)
- [ui-dashboard](ui-dashboard)
- [ui-support](ui-support)
- [ui-login](ui-login)
- [ui-layout](ui-layout)
- [ui-common](ui-common)
- [ui-default](ui-default)
- [ui-translate](ui-translate)
- [ui-employee](ui-employee)
- [ui-providers](ui-providers)
- [ui-professionals](ui-professionals)
- [ui-tasks](ui-tasks)
- [ui-ead](ui-ead)
- [ui-contracts](ui-contracts)
- [ui-carrier](ui-carrier)
- [ui-customers](ui-customers)
- [ui-report](ui-report)
- [ui-legacy](ui-legacy)

## Padrão visual

Toda wiki de submódulo deve manter a mesma abertura:

1. logo institucional
2. botões de doação e site
3. resumo do propósito do submódulo
4. links de instalação e uso
5. contratos, integrações e troubleshooting

## Template

Use [Template-Home-Submodulo](Template-Home-Submodulo) para criar novas páginas-base de submódulo.

## README migrado do repositorio

- [README](README)

## Fluxos transversais (documentação técnica)

Fluxos que atravessam mais de um submódulo. Comece pelo módulo dono da entrada e siga os links cruzados.

### Comercial / CRM

| Fluxo | Entrada |
| --- | --- |
| Cliente × Vendedor (vínculo e permissões) | https://github.com/ControleOnline/ui-crm/wiki/Cliente-Vendedor-Vinculo-e-Permissoes |
| Royalties a pagar (visão Franqueado) | https://github.com/ControleOnline/ui-crm/wiki/Royalties-a-pagar-Franqueado |
| Client Details — aba Mídias / gerenciador de avatar | https://github.com/ControleOnline/ui-customers/wiki/Client-Details-Media-Avatar |

Módulos do fluxo: `ui-crm` → `ui-customers` → `api-platform-people`
