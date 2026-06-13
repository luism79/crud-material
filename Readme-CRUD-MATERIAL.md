# CRUD Material

Aplicação de estudo em Angular com Angular Material para gerenciar clientes em um CRUD simples, com persistência local no navegador usando localStorage.

## Objetivo

Este projeto foi desenvolvido como exemplo didático para praticar:

- criação de componentes em Angular
- uso de Reactive Forms
- consumo de APIs públicas (Brasil API)
- uso de Angular Material
- persistência local com localStorage
- arquitetura básica em camadas (model, service, repository)

## Funcionalidades

- Cadastro de clientes
- Edição de clientes existentes
- Exclusão de clientes
- Consulta e busca por nome
- Validação de campos do formulário
- Integração com estados e municípios brasileiros
- Feedback visual com SnackBar

## Tecnologias utilizadas

- Angular 21
- Angular Material
- Angular Flex Layout
- RxJS
- TypeScript
- ngx-mask
- UUID
- localStorage

## Estrutura do projeto

- src/app/cadastro: tela de cadastro/edição
- src/app/consulta: tela de consulta e listagem
- src/app/services: regras de negócio e integração
- src/app/repositories: acesso aos dados e persistência
- src/app/models: modelos e interfaces
- src/app/services/api: integração com a Brasil API

## Como executar

1. Clone o repositório
2. Instale as dependências:

   ```bash
   npm install
   ```

3. Inicie a aplicação:

   ```bash
   npm start
   ```

4. Abra no navegador:

   ```text
   http://localhost:4200
   ```

## Observações

Este projeto foi criado com fins educacionais e utiliza armazenamento local no navegador para simular uma base de dados simples.
