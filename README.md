# 🚀 Desafio Técnico -- Automação E2E com Cypress + BDD

## 📋 Objetivo do Projeto

Este projeto foi desenvolvido como parte de um desafio técnico com o
objetivo de demonstrar:

-   Estruturação de automação E2E profissional
-   Aplicação de BDD com Gherkin
-   Uso de Page Object Model
-   Boas práticas anti-flake
-   Organização escalável de testes
-   Capacidade de resolver problemas reais de UI (ex: Drag and Drop)

Aplicação utilizada para os testes: https://demoqa.com

------------------------------------------------------------------------

# 🧰 Stack Utilizada

-   Node.js (\>= 18 recomendado)
-   Cypress 15
-   @badeball/cypress-cucumber-preprocessor (BDD)
-   @bahmutov/cypress-esbuild-preprocessor
-   esbuild
-   @4tw/cypress-drag-drop
-   cypress-real-events
-   cypress-file-upload

------------------------------------------------------------------------

# 🏗 Arquitetura do Projeto

O projeto foi estruturado seguindo boas práticas de mercado:

cypress/ e2e/ features/ step_definitions/ support/ pages/ commands.js
e2e.js fixtures/

Padrões aplicados:

-   Separação clara entre Feature, Steps e Page Objects
-   Reutilização de código
-   Baixo acoplamento
-   Fácil manutenção

------------------------------------------------------------------------

# 📂 Fixtures

A pasta `cypress/fixtures` é utilizada para armazenar dados de teste
reutilizáveis.

Exemplo:

-   `upload.txt` → utilizado para validar cenários de upload de arquivos
    através do plugin `cypress-file-upload`.

O uso de fixtures garante: - Organização dos dados - Reprodutibilidade
dos testes - Facilidade de manutenção

------------------------------------------------------------------------

# 🧪 Desafios Implementados

## ✅ Desafio 1 -- Web Tables

Cobertura:

-   Acesso à tela via navegação real (Home → Elements → Web Tables)
-   Inclusão de novo registro
-   Geração de email dinâmico com Date.now()
-   Validação do registro na tabela
-   Busca por email
-   Edição de registro
-   Exclusão de registro
-   Validação de estado vazio ("No rows found")

### 🎯 Estratégias Técnicas Aplicadas

-   Evitar seletores frágeis
-   Uso de dados dinâmicos para evitar conflito
-   Esperas baseadas em UI pronta (não uso de wait fixo)
-   Testes independentes

------------------------------------------------------------------------

## ✅ Desafio 2 -- Sortable (Drag and Drop)

Cobertura:

-   Acesso à aba Sortable
-   Seleção da aba "List"
-   Embaralhamento da lista
-   Drag and Drop real dos itens
-   Validação da ordenação final correta

### 🔎 Desafio Técnico Enfrentado

Os elementos utilizam atributos: data-handler-id (T0, T2, T4, T6, T8,
T10)

O drag nativo do Cypress não funcionava de forma confiável.

### 🛠 Solução Aplicada

-   Implementação do plugin @4tw/cypress-drag-drop
-   Uso de cypress-real-events para simulação mais realista
-   Validação por comparação de array completo (deep equal)

------------------------------------------------------------------------

# 🛡 Estratégias Anti-Flake

-   Não utilização de waits fixos
-   Validação explícita de visibilidade
-   Uso de dados únicos por execução
-   Testes desacoplados entre si
-   Garantia de que a ordem realmente mudou antes da validação final

------------------------------------------------------------------------

# ▶️ Como Executar

Instalar dependências:

npm install

Abrir Cypress:

npx cypress open

Executar em modo headless:

npx cypress run

------------------------------------------------------------------------

# 📦 Scripts Disponíveis

cy:open → Abre interface do Cypress\
cy:run → Executa todos os testes\
test:api → Executa testes de API\
test:ui → Executa testes de UI\
test:all → Executa todos os testes

------------------------------------------------------------------------

# 🎯 Decisões Técnicas

-   BDD foi escolhido para tornar cenários legíveis
-   Page Object Model para manutenção escalável
-   Plugins externos utilizados apenas quando necessário
-   Código organizado pensando em crescimento do projeto

------------------------------------------------------------------------

# 👨‍💻 Considerações Finais

Este projeto demonstra:

-   Organização profissional
-   Domínio de Cypress
-   Entendimento de problemas reais de UI
-   Aplicação de boas práticas de automação
-   Capacidade de estruturar projeto escalável

------------------------------------------------------------------------

## CI

-   O projeto possui pipeline no GitHub Actions que executa os testes automaticamente em push e pull request.


------------------------------------------------------------------------
Desenvolvido como parte de avaliação técnica em automação de testes.
