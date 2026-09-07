# ui-customers

Home base da wiki tecnica do submodulo `ui-customers`.

## Padrão

- Logo institucional
- Botao de doacao
- Site institucional
- Link para a Central de Ajuda
- Retorno para a home do app

## Links

- [App-Home](Home)
- [API-Home](https://github.com/ControleOnline/api-community/wiki)
- [Documentação para clientes](https://ajuda.controleonline.com/)

## Fluxos deste módulo

- [Client Details — abas e navegação (sem Categories)](https://github.com/ControleOnline/ui-customers/wiki/Client-Details-Abas-Navegacao)

- [Client Details — aba Franquia/Filial (PJ → PJ)](https://github.com/ControleOnline/ui-customers/wiki/Client-Details-Franquia-Filial)
- [Cliente × Vendedor — vínculo e permissões](https://github.com/ControleOnline/ui-customers/wiki/Cliente-Vendedor-Vinculo-e-Permissoes)

## Relação com `ui-people`

`ui-customers` é um consumidor de contexto. A tela de detalhes representa uma
pessoa, e não uma categoria exclusiva de cliente. As regras comuns de pessoa
física/jurídica, contexto, classificação, abas e deep links pertencem à
biblioteca central `ui-people` e devem ser consumidas por todos os tipos de
pessoa e vínculo.

Este módulo pode fornecer extensões específicas do contexto de cliente, mas
não deve manter uma cópia dos contratos centrais de detalhes.
