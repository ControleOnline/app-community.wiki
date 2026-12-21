# Smokes por tela

Um spec por tela do Manager, **sem mocks e sem build**: o navegador headless abre o ambiente publicado (dev ou staging), faz login com o usuário de teste e gera captura desktop + celular da tela, além de um relatório de textos suspeitos e erros. Código em `smoke/` (#1928).

## Quem usa

| Quem | Quando | Ambiente |
| --- | --- | --- |
| QA | Depois do merge da task na branch de integração e do deploy automático de dev. Roda **só a tela da entrega** e compara com o protótipo aceito do Design/UX. | dev |
| Design/UX | Só para ver uma tela **existente** que a wiki de ajuda não tem ou que está desatualizada. | dev ou staging |
| Documentador | Para gerar a captura atual da página da tela na wiki de ajuda. | dev ou staging |
| DevOps (job `3 · Staging browser tests`) | Todas as telas, depois que o job `2 · Web` publica o staging. O resultado libera o production-gate. | staging |

Os endereços dos ambientes ficam no job `1 · Configure` do `deploy.yml` e na configuração do agents-brain-community (`naming.services.dev_app_url`, `naming.services.staging_app_url`, `naming.services.screen_smoke`). O runner **recusa qualquer host que não seja o dev ou o staging declarados** (ou loopback), então nunca roda contra produção.

## Como rodar uma tela

Instale uma vez o Playwright numa pasta de ferramentas **fora do repositório**. O runner faz isso sozinho na primeira execução, em `~/.local/share/co-smoke-tools`, e o `node_modules` nunca é versionado.

```bash
# credenciais do usuário de teste: lidas do cofre de credenciais, nunca digitadas no texto
export SMOKE_ADMIN_USERNAME=...   # item do cofre: naming.services.screen_smoke.test_user_vault_item
export SMOKE_ADMIN_PASSWORD=...
BASE_URL=<endereço do ambiente de dev> node smoke/run.cjs marketplace-integration-mercadolivre
# só desktop ou só celular:
BASE_URL=<endereço do ambiente de dev> node smoke/run.cjs marketplace-integration-mercadolivre --project=mobile
```

Sem nome de tela, roda todas. O nome aceita parte do arquivo (`marketplace` acha `marketplace-integration-mercadolivre`).

Um ciclo leva cerca de 1 minuto para 3 telas × 2 viewports, com pico de ~300 MB de RAM. É um navegador por vez, fechado ao terminar.

## Onde sai o resultado

| Arquivo | Conteúdo |
| --- | --- |
| `smoke-results/screens/<tela>--desktop.png` e `--mobile.png` | Capturas de página inteira (anexar na issue) |
| `smoke-results/screens/<tela>--<viewport>.json` | Relatório por tela |
| `smoke-results/summary.md` | Resumo em pt-BR: textos suspeitos (chave crua, inglês, sem acento), erros de execução, erros de console e chamadas à API com erro |
| `smoke-results/.auth/state.json` | Sessão do usuário de teste (privada, não anexar) |

No job de staging, as capturas e o resumo vão para o artifact `staging-screen-smokes` e para o resumo do job. Os traces ficam de fora porque contêm o token da sessão.

## O que reprova

- O teste falha se a tela não abre, se a sessão cai na tela de login ou se há erro de execução não tratado na página.
- Os textos suspeitos aparecem no resumo. Por padrão eles não falham o teste; com `SMOKE_STRICT_TEXT=1`, falham. O QA e o Design/UX reprovam a entrega quando a captura mostra texto em inglês ou sem acento, cor fora do Manual de marca ou ação rara em destaque.
- O cache de traduções é apagado antes de cada execução (`localStorage.translates`), então chave sem tradução aparece crua.

## Como criar o spec de uma tela

Crie `smoke/screens/<tela>.smoke.cjs`. A rota é o nome da tela em kebab-case (`MarketplaceIntegrationPage` vira `/marketplace-integration-page`):

```js
// fluxo: <id do fluxo> | tela: <NomeDaTela>
const {screenSmoke} = require('../support/screen.cjs');

screenSmoke({
  name: 'minha-tela',               // nome dos arquivos de captura
  title: 'Minha tela',              // título no resumo
  route: '/minha-tela-page?x=1',
  ready: async (page, expect) => {  // o que prova que a tela carregou
    await expect(page.getByText('Título da tela').first()).toBeVisible();
  },
});
```

Use `public: true` para tela sem sessão (login). Não use `page.route` nem dados fictícios: o smoke de tela usa a API real do ambiente.

### Outros estados da mesma tela (`steps`)

Quando a tela tem painéis ou avisos que o QA precisa comparar com o protótipo, liste-os em `steps`. Cada etapa roda depois da primeira captura, na ordem, e gera `smoke-results/screens/<tela>-<etapa>--<viewport>.png` com o relatório dela:

```js
steps: [
  {
    name: 'imprimir-etiquetas',            // sufixo dos arquivos
    title: 'Painel Imprimir etiquetas',    // título no resumo
    run: async (page, expect) => {
      const button = page.getByText(/^Imprimir etiquetas/).first();
      if (!(await button.isVisible())) return 'sem etiquetas para imprimir';  // etapa pulada
      await button.click();
      await expect(page.getByText(/4 por folha/).first()).toBeVisible();
      return true;                          // capturar este estado
    },
  },
],
```

Quando `run` devolve um texto em vez de `true`, a etapa não falha: o resumo mostra "Etapa não exibida neste ambiente" com o motivo. Use isso só quando faltam dados no ambiente (por exemplo, nenhum envio pendente), nunca para esconder erro da tela. A etapa não pode gravar nada que mude dados reais: abra o painel, mas não confirme a impressão.

### Telas com spec

| Spec | Tela | Estados capturados |
| --- | --- | --- |
| `home` | Início | tela |
| `sign-in` | Login | tela |
| `marketplace-integration-mercadolivre` | Integração Mercado Livre | tela |
| `display-conferencia` | Display de conferência (ui-ppc#19) | lista de pedidos, painel "Imprimir etiquetas" (quando há envio pendente), aviso de código não reconhecido (quando o leitor do Mercado Livre está ativo) |

## Credenciais

`SMOKE_ADMIN_USERNAME` / `SMOKE_ADMIN_PASSWORD`, ou `PLAYWRIGHT_SESSION_JSON` (`{"username","password"}` ou um storageState do Playwright). Ficam no cofre de credenciais e nos secrets do repositório. Sem elas, o smoke falha com mensagem explícita.
