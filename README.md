# 🚀 Hub ICD Eventos - Extensão para Chrome

Uma poderosa extensão de navegador desenvolvida sob medida para otimizar as rotinas administrativas, financeiras e operacionais no painel do **ICD Eventos**.

Esta ferramenta unifica automações de e-mail, consultas dinâmicas de vendas e cálculos financeiros complexos em uma única interface inteligente e integrada ao sistema original.

---

## ✨ Funcionalidades

### 1. 🧮 Calculadora Financeira (Hub Premium)

_Injetada automaticamente na página de Relatórios de Produção._

- **Extração Inteligente:** Lê automaticamente os valores da tabela de relatórios (Vendas E-com, Vendas PDV e assinaturas QV).
- **Cálculo em Tempo Real:** Aplica taxas de desconto (padrão de 8% para E-com e 10% para PDV) e abate o valor das assinaturas (QV x R$20).
- **Taxas Ajustáveis:** Inputs interativos para alterar as porcentagens de desconto on-the-fly, recalculando o valor líquido e a previsão de parcelas instantaneamente.
- **Exportação Rápida:** Botão para copiar o resumo financeiro já formatado com emojis, pronto para colar no WhatsApp ou relatórios.
- **UI/UX Moderna:** Interface flutuante "Branded", que respeita a identidade visual do ICD (Azul/Ciano), com opção de minimizar para não atrapalhar a leitura da tabela.

### 2. 📅 Consulta Rápida de Datas (Cards de Passeios)

_Injetada na página de Vendas de Eventos._

- **Tooltip Dinâmico:** Ao passar o mouse sobre o código de um passeio nos cards, a extensão busca a data exata da viagem em segundo plano.
- **Bypass de CORS:** Utiliza um Service Worker (`background.js`) para fazer a ponte de comunicação e contornar bloqueios de segurança do navegador, trazendo os dados da página de detalhes sem que o usuário precise sair da tela de vendas.

### 3. 📧 Automação de E-mail (Locaweb)

- Scripts dedicados para automatizar rotinas no webmail, facilitando a comunicação com clientes.

---

## 📂 Estrutura de Arquivos

\`\`\`text
📁 extensao-icd-eventos/
├── 📄 manifest.json # Coração da extensão (Permissões e rotas)
├── 📄 background.js # Service Worker para requisições externas (CORS bypass)
├── 📄 content_calculadora.js # Lógica e UI do Hub Financeiro
├── 📄 content_vendas.js # Lógica dos tooltips nos cards de vendas
├── 📄 content_icd.js # Automações gerais do painel ICD
├── 📄 content_locaweb.js # Automações do Webmail Locaweb
├── 📄 style_vendas.css # Estilização adicional para os cards
├── 📄 icon.png # Ícone da extensão
└── 📄 README.md # Documentação do projeto
\`\`\`

---

## 🛠️ Tecnologias Utilizadas

- **JavaScript (Vanilla):** Lógica de manipulação do DOM e cálculos.
- **HTML5 & CSS3:** Injeção de interfaces flutuantes modernas e responsivas.
- **Chrome Extensions API (Manifest V3):** Gerenciamento de permissões, `host_permissions` e mensageria entre scripts via `Service Workers`.
- **Regex (Expressões Regulares):** Para limpeza de strings e extração precisa de valores monetários das tabelas.

---

## ⚙️ Como Instalar (Modo Desenvolvedor)

1. Faça o download ou clone a pasta do projeto para o seu computador.
2. Abra o Google Chrome e acesse `chrome://extensions/`.
3. No canto superior direito, ative o **"Modo do desenvolvedor"**.
4. Clique no botão **"Carregar sem compactação"** (Load unpacked).
5. Selecione a pasta onde os arquivos da extensão estão salvos.
6. Pronto! A extensão já está ativa. Basta acessar o painel do ICD Eventos para ver o Hub em ação.

> **Nota:** Sempre que editar os arquivos `.js`, lembre-se de clicar no ícone de "Recarregar" (setinha circular) no card da extensão em `chrome://extensions/` e dar F5 na página do sistema.

---

## 👨‍💻 Desenvolvedor

Desenvolvido por **Bruno Ferreira** (2026).
Criado para trazer velocidade, precisão e modernidade para a equipe do ICD Eventos.
