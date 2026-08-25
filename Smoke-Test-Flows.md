# Smoke Test Flows

Esta página define os fluxos de negócio usados pelos smoke tests do `app-community`.

QA só deve aprovar smoke de UI/browser quando a evidência tiver `fluxo: <id>` e prints/screenshot de cada etapa relevante do fluxo. Print solto, evidência parcial ou teste sem encaixe em fluxo deve ser devolvido para correção.

## Gate de evidência visual

Para cada fluxo, a evidência mínima é:

1. estado inicial ou tela de entrada;
2. dados críticos preenchidos ou selecionados;
3. ação principal executada;
4. transição entre módulos quando houver;
5. estado final, confirmação, erro esperado ou item criado/alterado;
6. manifesto ou resumo apontando o diretório dos artefatos.

## Fluxos oficiais do app

| fluxo | dono inicial | passos esperados | prints obrigatórios |
| --- | --- | --- | --- |
| `produto-cadastro` — Cadastro de produtos | `ui-products` | abrir produtos; iniciar cadastro; preencher dados obrigatórios; salvar; validar produto na listagem | um print por passo |
| `compra-fluxo` — Compra | `ui-shop` / `ui-orders` | abrir catálogo/POS; selecionar produto; montar carrinho; informar pagamento; validar confirmação | um print por passo |
| `device-configuracao` — Configuração de devices | `ui-config` / `ui-manager` | abrir configurações; selecionar device; alterar configuração; salvar; validar estado configurado | um print por passo |
| `pedido-criacao` — Criação de pedido | `ui-orders` | abrir pedidos; iniciar pedido; selecionar cliente/produtos; confirmar pedido; validar número/status | um print por passo |
| `producao-fluxo` — Produção | `ui-pcp` / `ui-products` | abrir produção; selecionar ordem/item; apontar etapa; finalizar produção; validar baixa/estado final | um print por passo |
| `cliente-cadastro` — Cadastro de cliente | `ui-crm` / `ui-customers` | abrir CRM/clientes; iniciar cadastro; preencher identificação/contato; salvar; validar cliente criado | um print por passo |
| `usuario-permissao` — Usuários, permissões e autenticação | `ui-login` / `ui-users` | abrir autenticação/admin; criar ou selecionar usuário; alterar permissão; salvar; validar acesso esperado | um print por passo |
| `financeiro-cobranca` — Cobrança, pagamento e conciliação | `ui-financial` / `ui-orders` | abrir financeiro/pagamento; gerar cobrança; registrar pagamento; validar confirmação; validar conciliação/listagem | um print por passo |
| `logistica-entrega` — Entrega e logística | `ui-logistic` | abrir entregas; selecionar entrega; executar ação logística; confirmar status; validar conclusão | um print por passo |
| `relatorio-consulta` — Relatórios e consultas gerenciais | `ui-report` / `ui-manager` | abrir relatório; aplicar filtros; executar consulta; validar dados exibidos; registrar evidência final | um print por passo |
| `outros` — Outros | app-community | declarar justificativa; executar smoke técnico; capturar estado inicial; capturar resultado final | prints mínimos de entrada e saída, com justificativa |

## Como os robôs devem usar

- O runner do app lê o manifesto `scripts/browser-smoke-flows.cjs`.
- O grupo técnico (`manager`, `admin`, `delivery`, `pos`) é derivado dos fluxos; o grupo não é mais a fonte de verdade.
- Ao criar ou alterar um smoke, declarar `fluxo: <id>` no teste, comentário ou evidência da issue.
- Ao entregar para QA, anexar o diretório de artefatos e o resumo dos prints por etapa.
