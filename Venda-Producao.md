<!-- fluxo: sales-production | etapa: geral | app_type (domínio): transversal -->

# Fluxo `sales-production` — Venda / produção

Este é o fluxo geral que atravessa os aplicativos `MANAGER`, `SHOP`, `POS`, `CHECKOUT`, `PPC`, `DELIVERY`, `CAIXA` e integrações de marketplace. Ele é a página humana de entrada; os subfluxos abaixo são as partes que devem ser executadas e evidenciadas separadamente.

**Índice central:** [Smoke-Test-Flows](Smoke-Test-Flows) · **API:** [Fluxos de Smoke](https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke)

## Fluxo geral

```mermaid
flowchart TD
  A[MANAGER: empresa, permissões e devices] --> B{Canal de venda}
  B -->|SHOP| C[Catálogo → carrinho → pedido]
  B -->|POS balcão| D[Pedido balcão]
  B -->|POS mesa/comanda| E[Pedido linked: mesa, garçom, comanda]
  B -->|Marketplace| F[Pedido externo]
  C --> G{Política de pagamento}
  D --> G
  E --> G
  F --> H[Pedido de venda]
  G -->|prepaid| I[CHECKOUT: cobra antes da produção]
  G -->|preparar antes de pagar| H
  G -->|pagar na saída/entrega| H
  I --> H
  H --> J{Produto tem fila?}
  J -->|sim| K[PPC: materializa fila → produção → impressão]
  J -->|não| L[PPC: vai direto para conferência]
  K --> M[Separação → conferência → pronto]
  L --> M
  M --> N{Saída}
  N -->|delivery próprio| O[DELIVERY: entrega e cobra se houver saldo]
  N -->|iFood/99| P[Courier externo → integração externa]
  N -->|mesa/comanda| Q[Garçom/POS ou CHECKOUT cobra saldo]
  N -->|retirada| R[CHECKOUT/POS conclui retirada]
  O --> S[CAIXA: consulta/fecha]
  P --> S
  Q --> S
  R --> S
  S --> T[Fluxo encerrado]
```

## Regras que não podem ser invertidas

- `MANAGER` configura empresa, permissões, menus e devices `PDV`, `DISPLAY` e `PRINT`; não substitui a operação do `POS`.
- `SHOP`, `POS` e marketplace podem usar políticas de pagamento diferentes. `prepaid` passa por `CHECKOUT` antes da produção; mesa/comanda pode preparar antes de pagar.
- Pessoa/cliente do pedido não deve ser confundida com usuário de acesso; o cadastro de usuário é sempre o último passo do fluxo específico quando aplicável. Consulte [Cadastro de Pessoas](https://github.com/ControleOnline/ui-people/wiki/Cadastro-de-Pessoas).
- Item sem fila de produção vai para conferência, nunca direto para delivery/retirada. Item com fila passa por produção, impressão, separação, conferência e estado `ready`.
- Depois de `ready`, o sistema decide o tipo de saída. Não se pergunta novamente se o pedido está pronto e não há cobrança pendente antes dessa decisão.
- Delivery próprio só cobra na entrega quando a empresa é responsável e a invoice ainda está aberta. iFood/99 seguem o fluxo de courier externo e não devem abrir `DELIVERY` próprio.

## Subfluxos por contexto

Cada seção é um subfluxo do mesmo `fluxo: sales-production`; o smoke pode terminar em um encaminhamento para outra seção, que deve ser seguido pelo link indicado.

### `manager-setup` — MANAGER / ADMIN

<!-- fluxo: sales-production | etapa: manager-setup | app_type (domínio): MANAGER -->

`MANAGER → empresa → usuários/permissões → menus → PDV/DISPLAY/PRINT → canal habilitado`.

Saída: [configuração de devices](Smoke-Helpers-Device-Configuracao) e, para permissões/conta, [fluxo de usuários](https://github.com/ControleOnline/ui-users/wiki). A criação do usuário é o último passo, depois do grupo/pessoa estar definido.

### `shop-order` — SHOP

<!-- fluxo: sales-production | etapa: shop-order | app_type (domínio): SHOP -->

`SHOP → catálogo → carrinho → pedido → política de pagamento`.

`prepaid` encaminha para [`checkout-payment`](#checkout-payment--cobrança); preparar antes de pagar encaminha diretamente para [`ppc-production`](#ppc-production--produção-e-conferência). Não reutilizar mesa/comanda neste contexto.

### `pos-counter` e `pos-linked` — POS / PDV

<!-- fluxo: sales-production | etapa: pos-counter | app_type (domínio): POS -->

- Balcão: `POS → pedido balcão → prepaid? → CHECKOUT ou sale order`.
- Mesa/comanda: `POS → garçom → mesa/comanda → itens → linked order → preparar → cobrança no POS ou na saída`.

O vendedor/garçom segue este caminho próprio; não deve ser tratado como o cadastro/operação de cliente, funcionário ou fornecedor. Cobrança no POS encaminha para [`checkout-payment`](#checkout-payment--cobrança) e, após o pedido de venda, para [`ppc-production`](#ppc-production--produção-e-conferência).

### `checkout-payment` — CHECKOUT / CAIXA

<!-- fluxo: sales-production | etapa: checkout-payment | app_type (domínio): CHECKOUT -->

`CHECKOUT → invoice → carteira/meio de pagamento → pago → sale order`.

Na saída, o checkout só cobra saldo residual correspondente a `mesa/comanda`, `retirada` ou `delivery`; não altera a política do canal. Depois do pagamento, retorne a [`ppc-production`](#ppc-production--produção-e-conferência) se a produção ainda não terminou, ou a [`cash-close`](#cash-close--caixa) quando a entrega/retirada estiver encerrada.

### `ppc-production` — PPC / produção

<!-- fluxo: sales-production | etapa: ppc-production | app_type (domínio): PPC -->

`sale order → fila materializada → produção → print → separação → conferência → ready`.

Se o produto não possuir fila, pule apenas a produção e a impressão: `sale order → conferência → ready`. Nunca pule a conferência nem envie antes de `ready`. Ao atingir `ready`, encaminhe para [`delivery-handoff`](#delivery-handoff--entrega) ou [`exit-handoff`](#exit-handoff--mesa-e-retirada).

### `delivery-handoff` — DELIVERY

<!-- fluxo: sales-production | etapa: delivery-handoff | app_type (domínio): DELIVERY -->

`ready → tipo delivery → próprio?`.

- Próprio: abrir `DELIVERY`, atribuir entregador, entregar e cobrar somente se houver saldo aberto; depois `closed`.
- iFood/99 ou outro courier externo: registrar/acompanhar a integração externa; não abrir a operação de courier próprio.

Para contratos HTTP e estados de API, seguir o subfluxo equivalente em [Venda / produção — API](https://github.com/ControleOnline/api-community/wiki/Venda-Producao).

### `exit-handoff` — mesa, comanda e retirada

<!-- fluxo: sales-production | etapa: exit-handoff | app_type (domínio): POS/CHECKOUT -->

`ready → saída mesa/comanda ou retirada → cobrar no POS do garçom ou CHECKOUT/MANAGER → closed`.

O caminho `waiterPosCharge` é diferente do `exitCharge`: o primeiro cobra pelo POS do garçom; o segundo usa CHECKOUT/MANAGER. Ambos terminam em [`cash-close`](#cash-close--caixa).

### `cash-close` — CAIXA / financeiro

<!-- fluxo: sales-production | etapa: cash-close | app_type (domínio): CAIXA -->

`invoice, cobrança de saída/entrega, saldo e fechamento → pedido encerrado`.

Se a consulta gerar conciliação ou relatório, continuar em [financeiro/cobrança](https://github.com/ControleOnline/app-community/wiki/Smoke-Test-Flows#financeiro-cobrança) ou [relatórios](https://github.com/ControleOnline/app-community/wiki/Smoke-Test-Flows#relatórios-e-consultas), conforme o caso.

## Fluxos de cadastro com URLs próprias

Cada item abaixo é um smoke independente. A tela específica chama internamente `ui-people`, mas mantém sua própria URL, título, permissões, campos e regras.

### `cliente-cadastro`

<!-- fluxo: cliente-cadastro | etapa: url-clientes -->

`ClientsIndex → ClientDetails → cadastro/edição de PF ou PJ → usuário por último`. PF não tem aba de contatos; PJ pode ter contatos.

### `funcionario-cadastro`

<!-- fluxo: funcionario-cadastro | etapa: url-funcionarios -->

`/hr/employees → /hr/employees/details → dados de RH → funções/contrato → usuário por último`.

### `minhas-empresas-cadastro`

<!-- fluxo: minhas-empresas-cadastro | etapa: url-minhas-empresas -->

`MyCompaniesPage → MyCompanyDetails → PJ titular → contatos → usuário do contato por último`.

### `franquia-cadastro`

<!-- fluxo: franquia-cadastro | etapa: url-franquias -->

`FranchiseesIndex → empresa matriz → franquia PJ → vínculos/permissões → contatos → usuário por último`. É um contexto dentro de Minhas Empresas, não um alias de cliente.

### `fornecedor-cadastro`

<!-- fluxo: fornecedor-cadastro | etapa: url-fornecedores -->

`ProvidersIndex → provider detail → cadastro/edição → PJ com contatos ou PF sem contatos → usuário por último`.

### `vendedor-cadastro`

<!-- fluxo: vendedor-cadastro | etapa: url-vendedores -->

`contexto vendedor → pessoa/relacionamento operacional → comissão → usuário por último → venda identifica o vendedor`. Este fluxo não pode ser substituído pelo smoke de cliente ou funcionário.

### `motoboy-cadastro`

<!-- fluxo: motoboy-cadastro | etapa: url-motoboys -->

`/delivery/courier → pessoa → veículo → presença/escala → pedido/pagamento → usuário por último`.

### `transportador-cadastro`

<!-- fluxo: transportador-cadastro | etapa: url-transportadores -->

`ui-carrier/ui-providers → pessoa/empresa transportadora → documentos/vínculo logístico → usuário por último`. Não confundir com fornecedor ou motoboy.

## Contrato de smoke e arquivos

Todo teste, manifesto e arquivo alterado que implemente uma etapa deve declarar no topo `fluxo: sales-production | etapa: <subfluxo>`. O manifesto precisa listar os passos e evidenciar as transições entre apps. O índice central [Smoke-Test-Flows](Smoke-Test-Flows) é obrigatório para QA.

## Pontes para outros fluxos

| Quando o fluxo chegar a… | Continuar em |
| --- | --- |
| cadastro de pessoa/cliente | [cliente-cadastro](https://github.com/ControleOnline/ui-people/wiki/Cadastro-de-Pessoas) |
| criação/autorização de usuário | [usuario-permissao](https://github.com/ControleOnline/ui-users/wiki) — sempre último passo do cadastro do grupo |
| pagamento/invoice | [financeiro-cobranca](https://github.com/ControleOnline/app-community/wiki/Smoke-Test-Flows#financeiro-cobrança) |
| produção e ready | `ppc-production` nesta página |
| entrega própria | `delivery-handoff` nesta página |
| courier iFood/99 ou API externa | [integracao-api](https://github.com/ControleOnline/api-community/wiki/Fluxos-de-Smoke#integracao-api) |
