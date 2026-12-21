# Smoke Test Flows — app-community

Espelho técnico do catálogo canônico de **fluxos de negócio** usados em smoke tests no ecossistema ControleOnline.

**Fonte canônica (agents-brain-community):** [smoke-test-flows.md](https://github.com/ControleOnline/agents-brain-community/blob/d9e6bbfc957bf88888341e8bdc589d99419fe0e4/agents/skills/shared/quality/smoke-test-flows.md)

Alterações no catálogo só por solicitação humana explícita. Agents não inventam novos fluxos.

## Índice central obrigatório

Este índice é a porta de entrada humana e a fonte de associação do QA. Todo smoke deve apontar para um item abaixo; o QA recusa qualquer código sem `fluxo: <id>`, página wiki central, manifesto de etapas e comentário de topo `fluxo: <id> | etapa: <id>` nos arquivos alterados.

| fluxo | página de referência |
| --- | --- |
| `produto-cadastro` | [ui-products](https://github.com/ControleOnline/ui-products/wiki) |
| `compra-fluxo` | [ui-orders](https://github.com/ControleOnline/ui-orders/wiki) |
| `device-configuracao` | [Smoke helpers — device-configuracao](Smoke-Helpers-Device-Configuracao) |
| `pedido-criacao` | [ui-orders](https://github.com/ControleOnline/ui-orders/wiki) · [ui-crm](https://github.com/ControleOnline/ui-crm/wiki) |
| `sales-production` | [Venda / produção — fluxo geral e subfluxos por contexto](Venda-Producao) |
| `cliente-cadastro` | [Cadastro de cliente](Venda-Producao#cliente-cadastro) |
| `funcionario-cadastro` | [Cadastro de funcionário](Venda-Producao#funcionario-cadastro) |
| `minhas-empresas-cadastro` | [Minhas empresas](Venda-Producao#minhas-empresas-cadastro) |
| `franquia-cadastro` | [Franquias dentro de minhas empresas](Venda-Producao#franquia-cadastro) |
| `fornecedor-cadastro` | [Cadastro de fornecedor](Venda-Producao#fornecedor-cadastro) |
| `vendedor-cadastro` | [Cadastro e operação de vendedor](Venda-Producao#vendedor-cadastro) |
| `motoboy-cadastro` | [Cadastro de motoboy](Venda-Producao#motoboy-cadastro) |
| `transportador-cadastro` | [Cadastro de transportador](Venda-Producao#transportador-cadastro) |
| `producao-fluxo` | subfluxo `ppc-production` em [Venda / produção](Venda-Producao) |
| `cliente-cadastro` | [ui-people — Cadastro de Pessoas](https://github.com/ControleOnline/ui-people/wiki/Cadastro-de-Pessoas) · [ui-customers](https://github.com/ControleOnline/ui-customers/wiki) |
| `usuario-permissao` | [ui-users](https://github.com/ControleOnline/ui-users/wiki) · [api-platform-people — Create Account](https://github.com/ControleOnline/api-platform-people/wiki/Auto-cadastro-Create-Account) |
| `financeiro-cobranca` | [ui-financial](https://github.com/ControleOnline/ui-financial/wiki) |
| `logistica-entrega` | [ui-logistic](https://github.com/ControleOnline/ui-logistic/wiki) |
| `relatorio-consulta` | [ui-report](https://github.com/ControleOnline/ui-report/wiki) |
| `integracao-api` | [api-community — Fluxos de Smoke](https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke) |
| `outros` | [Justificativa e fallback](https://github.com/ControleOnline/agents-brain-community/blob/d9e6bbfc957bf88888341e8bdc589d99419fe0e4/agents/skills/shared/quality/smoke-test-flows.md#catálogo-oficial) |

O índice correspondente da API está em [api-community — Fluxos de Smoke](https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke). As duas páginas devem permanecer sincronizadas.

## Gate obrigatório de evidência visual

QA **não pode aprovar** smoke test de UI/browser se a evidência não cobrir o fluxo inteiro com prints/screenshot.

Para cada smoke de UI/browser, a evidência mínima é:

1. `fluxo: <id>` declarado no teste, manifesto, comentário ou evidência da issue.
2. Lista de passos do fluxo executado.
3. Print/screenshot de cada passo relevante, incluindo:
   - estado inicial / tela de entrada;
   - preenchimentos ou seleção de dados críticos;
   - ação principal;
   - feedback visual de sucesso, erro esperado ou estado final;
   - qualquer transição que prove integração entre módulos.
4. Artefatos persistidos em diretório de resultados do smoke, com manifesto ou resumo indicando o fluxo.
5. Justificativa explícita quando um passo não puder gerar print por limitação técnica.

Falta de prints por etapa, prints que não permitem reconstruir a jornada ou smoke sem fluxo declarado bloqueiam `agent:qa:accepted`.

Relação com qualidade de código: [code-quality.md](https://github.com/ControleOnline/agents-brain-community/blob/master/agents/skills/controleonline/shared-quality-code-quality/SKILL.md) — evidência parcial bloqueia QA; manifesto deve permitir reconstruir a jornada.


## Fonte antiga não utilizada

As referências históricas aos flowcharts do admin não são fonte de aceite. A fonte vigente é o índice central acima e as páginas wiki vinculadas.


## Catálogo oficial

| id | ator principal | nome |
| --- | --- | --- |
| `produto-cadastro` | backoffice / gestor | Cadastro de produtos |
| `compra-fluxo` | comprador / loja / POS | Compra |
| `device-configuracao` | admin / operador | Configuração de devices |
| `pedido-criacao` | vendedor / operador | Criação de pedido |
| `sales-production` | venda / produção transversal | Venda, produção, pagamento e saída entre apps |
| `funcionario-cadastro` | RH / gestor | Cadastro de funcionário |
| `minhas-empresas-cadastro` | titular / gestor | Minhas empresas |
| `franquia-cadastro` | franqueador / gestor | Franquias vinculadas à empresa |
| `fornecedor-cadastro` | compras / gestor | Cadastro de fornecedor |
| `vendedor-cadastro` | vendedor / gestor | Cadastro, usuário e operação de vendedor |
| `motoboy-cadastro` | logística | Cadastro e operação de motoboy |
| `transportador-cadastro` | logística | Cadastro e operação de transportador |
| `producao-fluxo` | produção / operação | Produção |
| `cliente-cadastro` | CRM / atendimento | Cadastro de cliente |
| `usuario-permissao` | admin | Usuários, permissões e autenticação |
| `financeiro-cobranca` | financeiro | Cobrança, pagamento e conciliação |
| `logistica-entrega` | logística / entrega | Entrega e logística |
| `relatorio-consulta` | gestor | Relatórios e consultas gerenciais |
| `integracao-api` | sistema / API | Integração API entre módulos |
| `outros` | qualquer | Outros (fallback com justificativa obrigatória) |

## Regras de uso

1. Todo smoke novo ou alterado deve referenciar **exatamente um** `id` da tabela (preferir o mais específico).
2. Preferir o fluxo de negócio real exercitado pelo teste; usar `outros` só quando não houver correspondência razoável e **justificar** na issue.
3. Em comentários de issue, evidência de QA ou descrição do smoke, declarar: `fluxo: <id>`.
4. Não criar aliases, sub-fluxos ou nomes paralelos sem atualização humana da skill canônica.
5. Smokes de infraestrutura, login genérico, healthcheck ou UI pontual sem jornada de negócio → `outros`, com justificativa objetiva.
6. Testes espalhados por módulo devem ser encaixados em um manifesto por fluxo; o módulo/arquivo executado é detalhe de implementação.

## Encaixe por visão (`people_domain.app_type`)

Os fluxos acima atravessam várias visões do produto. Exemplos de encaixe (não exaustivo):

| fluxo | visões típicas | módulos de UI comuns |
| --- | --- | --- |
| `produto-cadastro` | MANAGER, SHOP | ui-products, ui-config |
| `compra-fluxo` | SHOP, POS | ui-shop, ui-orders |
| `device-configuracao` | MANAGER, ADMIN | ui-common, ui-config, ui-manager |
| `pedido-criacao` | POS, CRM, MANAGER | ui-orders, ui-crm |
| `sales-production` | MANAGER, SHOP, POS, CHECKOUT, PPC, DELIVERY, CAIXA | ui-manager, ui-shop, ui-orders, ui-ppc, ui-logistic e integrações |
| `producao-fluxo` | MANAGER, SERVICE | ui-orders, ui-logistic |
| `cliente-cadastro` | CRM, MANAGER | ui-customers, ui-people, ui-crm |
| `usuario-permissao` | ADMIN, MANAGER | ui-login, ui-people, ui-users |
| `financeiro-cobranca` | MANAGER | ui-financial |
| `logistica-entrega` | DELIVERY, MANAGER | ui-logistic, ui-orders |
| `relatorio-consulta` | MANAGER | ui-report, ui-dashboard |
| `integracao-api` | sistema | backends api-platform-* / api-community |

Cada módulo deve documentar o que **faz** e o que **não deve assumir** na visão envolvida; detalhes de implementação ficam na wiki do submódulo.

## Scripts e validação no app-community

| Artefato | Uso |
| --- | --- |
| `scripts/browser-smoke-flows.cjs` | agrupamento / execução de smokes browser |
| `scripts/browser-smoke-groups.cjs` | grupos de smoke |
| `scripts/run-browser-smokes.cjs` | runner |
| `scripts/validate-smoke-flow-catalog.cjs` | validação do catálogo local vs canônico |

## Suites de referência por fluxo

Exemplos de smoke E2E devem apontar para uma página do índice central e declarar cada etapa no manifesto:

| Suite | Módulo | Issue | Contrato documentado |
| --- | --- | --- | --- |
| `flowchart1WaiterTabs` (mesa + ≥2 comandas → settlement → Ready) | `ui-orders` | [#605](https://github.com/ControleOnline/app-community/issues/605) | [LinkedOrderSettlement — Mesa com múltiplas comandas](https://github.com/ControleOnline/ui-orders/wiki/LinkedOrderSettlement-Mesa-Comandas) |

## Links relacionados

| Destino | URL |
| --- | --- |
| Skill canônica (agents-brain-community) | https://github.com/ControleOnline/agents-brain-community/blob/d9e6bbfc957bf88888341e8bdc589d99419fe0e4/agents/skills/shared/quality/smoke-test-flows.md |
| code-quality | https://github.com/ControleOnline/agents-brain-community/blob/master/agents/skills/controleonline/shared-quality-code-quality/SKILL.md |
| Papel QA | https://github.com/ControleOnline/agents-brain-community/blob/master/agents/roles/qa/agent.md |
| Wiki API — Fluxos de Smoke | https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke |
| Issue de origem (hotfix visual) | https://github.com/ControleOnline/agents-brain-community/issues/175 |
| Índice central da API | https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke |


## Jornadas documentadas

| Jornada | Módulo / página | Issue |
| --- | --- | --- |
| Single product balcão/prepaid → Ready | [ui-orders · Flowchart 1 prepaid](https://github.com/ControleOnline/ui-orders/wiki/Flowchart-1-Single-Product-Prepaid) | [#603](https://github.com/ControleOnline/app-community/issues/603) |

Cada jornada declara `fluxo: <id>`, página wiki central, etapa e gera prints por etapa.

## Fora de escopo desta página

- Implementação dos arquivos de teste (Playwright, etc.) nos repositórios de produto.
- Runners, workflows de CI ou inventário completo de arquivos de teste.
- Alteração do catálogo sem solicitação humana.


## Helpers reutilizáveis — `device-configuracao`

Biblioteca de smoke (login ADMIN + DeviceConfig PDV/DISPLAY/PRINT + troca de app) usada como pré-condição das jornadas de `device-configuracao`.

Documentação técnica completa: **[Smoke helpers — device-configuracao](Smoke-Helpers-Device-Configuracao)**.

- Código: `ui-tests` `src/tests/helpers/adminDeviceFlow.js` (+ `adminLogin`, `deviceConfig`, `switchApp`, `smokeCredentials`, `smokeEvidence`).
- Spec isolado: `ui-tests` `src/tests/browser/admin/device-configuracao.spec.js`.
- Manifesto: `fluxo: device-configuracao`, página no índice central, etapas e prints: login → lista-devices → pdv/display/print salvos → app-pos-aberto.
- Issue: [app-community#602](https://github.com/ControleOnline/app-community/issues/602).
