# ui-people

Home base da wiki tecnica do submodulo `ui-people`.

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

## Documentação técnica relacionada

- [People list — filtros linkType / employees-index](https://github.com/ControleOnline/ui-people/wiki/People-List-LinkType-Filters-Employees-Index) (app-community#760, #967, #981)

## Ownership do detalhe de pessoas

`ui-people` é a biblioteca central do detalhe de toda pessoa física ou
jurídica. Cliente, fornecedor, colaborador, vendedor, prospect, franqueado,
empresa, usuário, entregador e qualquer novo tipo de vínculo são contextos de
uma mesma pessoa e devem consumir o contrato central de detalhes.

Módulos de contexto podem acrescentar operações específicas, mas não podem
duplicar a resolução de pessoa, contexto, abas comuns, classificação, deep
links ou regras de aba inicial. A implementação compartilhada está em
`src/react/utils/peopleDetailsHelpers.js`.
