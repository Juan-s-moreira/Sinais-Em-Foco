# 👋 Sinais Em Foco

<p>
  <a href="#-português">🇧🇷 Português</a> •
  <a href="#-english">🇺🇸 English</a>
</p>

---

## 🇧🇷 Português

**Sinais Em Foco** é uma aplicação web educacional dedicada ao ensino de **LIBRAS (Língua Brasileira de Sinais)**, construída com foco em acessibilidade web (WAI-ARIA), tipografia de alta legibilidade e design Mobile-First.

### ✨ Funcionalidades

- **Alfabeto em Libras:** Grade interativa de **A a Z** com ilustrações do alfabeto manual e descrições acessíveis.
- **Saudações (12 expressões):** Sinais essenciais do cotidiano (*Oi / Olá*, *Tudo bem?*, *Bom dia*, *Boa tarde*, *Boa noite*, *Obrigado(a)*, *Por favor*, *Até logo / Tchau*, *Desculpa / Com licença*, *Prazer em conhecer*, *De nada* e *Até amanhã*) com descrições de movimento e ícones SVG temáticos.
- **Interações (12 expressões):** Frases práticas para conversação (*Posso ajudar?*, *Qual é o seu nome?*, *Meu nome é...*, *Você sabe Libras?*, *Estou aprendendo Libras*, *Pode repetir, por favor?*, *Mais devagar, por favor*, *Não entendi*, *Entendi / Compreendi*, *Espere um momento, por favor*, *Onde fica...?* e *Você precisa de ajuda?*).
- **Integração Inteligente com VLibras 3D:** Botão **`Ver no VLibras`** que abre automaticamente o avatar 3D (caso esteja fechado), isola cliques de elementos secundários da interface e envia frases otimizadas (`vlibrasText`) para evitar soletração indesejada.
- **Tradutor de Palavras:** Digite palavras ou nomes para visualizar a soletração no alfabeto manual em Libras, com aviso visual para caracteres não suportados e envio ao VLibras.
- **Acessibilidade e Design Responsivo:**
  - Navegação por abas seguindo o padrão **WAI-ARIA** (`role="tablist"`, `role="tab"`, `role="tabpanel"`) com suporte completo a teclado (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
  - Atualizações anunciadas para leitores de tela (`aria-live="polite"`, `role="status"`, `aria-pressed` e `aria-busy`).
  - Tipografia acessível com **Atkinson Hyperlegible Next** para textos/botões e **Plus Jakarta Sans** para títulos.

### 🛠️ Tecnologias Utilizadas

- **HTML5 Semântico**
- **CSS3 Puro** (Mobile-First, variáveis CSS e suporte a `prefers-reduced-motion`)
- **TypeScript Estrito** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, sem uso de `any`), compilado para **JavaScript ES6+ nativo** sem frameworks externos
- **VLibras Widget** (`vlibras.gov.br`)
- **Google Fonts** (Atkinson Hyperlegible Next & Plus Jakarta Sans)

### 📁 Estrutura do Projeto

```text
Sinais-Em-Foco/
├── assets/               # Imagens do alfabeto manual (img-a.png ... img-z.png) e capa
├── dist/                 # Módulos ES6+ compilados a partir de src/
├── src/
│   ├── types.ts          # Interfaces estritas, union types e type guards
│   ├── alphabet.ts       # Dataset do alfabeto manual (A–Z)
│   ├── greetings.ts      # Dataset da categoria Saudações (12 sinais)
│   ├── interactions.ts   # Dataset da categoria Interações (12 sinais)
│   ├── catalog.ts        # Catálogo unificado de categorias
│   ├── vlibras.ts        # Integração e controle de abertura/tradução do VLibras
│   └── script.ts         # Lógica de UI, abas WAI-ARIA e tradutor de palavras
├── index.html            # Estrutura semântica principal
├── style.css             # Estilização Mobile-First
├── tsconfig.json         # Configuração do compilador TypeScript
└── package.json          # Dependências de desenvolvimento (TypeScript)
```

### 🚀 Como Executar Localmente

1. Clone o repositório e instale as dependências de desenvolvimento:

```bash
git clone https://github.com/Juan-s-moreira/Sinais-Em-Foco.git
cd Sinais-Em-Foco
npm install
```

2. Compile os arquivos TypeScript para `dist/`:

```bash
npx tsc
```

3. Sirva o projeto por um servidor HTTP local (como a extensão **Live Server** do VS Code ou `npx serve .`), pois módulos ES (`<script type="module">`) exigem execução via HTTP em vez de `file://`.

### 🖼️ Como Adicionar Ilustrações ou Novos Sinais

- Para substituir um placeholder de **Saudações** ou **Interações** por uma imagem/GIF real:
  1. Salve o arquivo no caminho indicado em `mediaSrc` (por exemplo, `assets/greetings/bom-dia.png` ou `assets/interactions/onde-fica.png`).
  2. Altere `mediaStatus` de `'placeholder'` para `'ready'` no item correspondente em `src/greetings.ts` ou `src/interactions.ts`.
  3. Execute `npx tsc` para atualizar `dist/`.

### 🤝 Como Contribuir

Contribuições são muito bem-vindas! Você pode abrir uma *issue*, enviar um *pull request* ou entrar em contato pelos links abaixo:

- **GitHub:** [Juan-s-moreira](https://github.com/Juan-s-moreira)
- **LinkedIn:** [juan-s-moreira](https://www.linkedin.com/in/juan-s-moreira/)
- **Email:** juan.moreira62@outlook.com

### 📄 Licença

Este projeto é distribuído sob a licença **MIT**.

---

## 🇺🇸 English

**Sinais Em Foco** (*Signs in Focus*) is an educational web application for learning **LIBRAS (Brazilian Sign Language)**, built with a focus on web accessibility (WAI-ARIA), high-legibility typography, and Mobile-First responsive design.

### ✨ Features

- **Libras Manual Alphabet (`Alfabeto`):** Interactive **A–Z** grid with manual alphabet illustrations and accessible descriptions.
- **Greetings (`Saudações` — 12 signs):** Common everyday greetings (*Oi / Olá*, *Tudo bem?*, *Bom dia*, *Boa tarde*, *Boa noite*, *Obrigado(a)*, *Por favor*, *Até logo / Tchau*, *Desculpa / Com licença*, *Prazer em conhecer*, *De nada*, and *Até amanhã*) with Portuguese movement descriptions and distinct thematic inline SVG placeholders.
- **Everyday Interactions (`Interações` — 12 signs):** Practical conversational phrases (*Posso ajudar?*, *Qual é o seu nome?*, *Meu nome é...*, *Você sabe Libras?*, *Estou aprendendo Libras*, *Pode repetir, por favor?*, *Mais devagar, por favor*, *Não entendi*, *Entendi / Compreendi*, *Espere um momento, por favor*, *Onde fica...?*, and *Você precisa de ajuda?*).
- **Smart 3D VLibras Integration:** Dedicated **`Ver no VLibras`** button that automatically opens the 3D VLibras avatar when closed, isolates secondary UI clicks, and routes sign-friendly `vlibrasText` phrases so the avatar performs actual signs instead of fingerspelling labels.
- **Word Translator:** Type names or words to render manual alphabet signs sequentially, with visual indicators for unsupported characters and VLibras forwarding.
- **Accessibility & Responsive Design:**
  - WAI-ARIA tab navigation (`role="tablist"`, `role="tab"`, `role="tabpanel"`) with full keyboard support (`ArrowLeft`, `ArrowRight`, `Home`, `End`).
  - Screen-reader live feedback (`aria-live="polite"`, `role="status"`, `aria-pressed`, `aria-busy`).
  - Accessible typography pairing **Atkinson Hyperlegible Next** for UI/body text with **Plus Jakarta Sans** for headings.

### 🛠️ Tech Stack

- **Semantic HTML5**
- **Pure CSS3** (Mobile-First layout, CSS custom properties, `prefers-reduced-motion` support)
- **Strict TypeScript** (`strict`, `noUncheckedIndexedAccess`, `exactOptionalPropertyTypes`, zero `any`), compiled to **vanilla ES6+ JavaScript** with no heavy UI frameworks
- **VLibras Widget** (`vlibras.gov.br`)
- **Google Fonts** (Atkinson Hyperlegible Next & Plus Jakarta Sans)

### 📁 Project Structure

```text
Sinais-Em-Foco/
├── assets/               # Manual alphabet illustrations (img-a.png ... img-z.png) and cover image
├── dist/                 # Compiled ES6+ modules emitted from src/
├── src/
│   ├── types.ts          # Strict interfaces, union types, and type guards
│   ├── alphabet.ts       # Manual alphabet dataset (A–Z)
│   ├── greetings.ts      # Greetings category dataset (12 signs)
│   ├── interactions.ts   # Interactions category dataset (12 signs)
│   ├── catalog.ts        # Unified category catalog
│   ├── vlibras.ts        # VLibras widget auto-open, click isolation, and translation bridge
│   └── script.ts         # Sign explorer UI, WAI-ARIA tabs, and word translator logic
├── index.html            # Main semantic HTML document
├── style.css             # Mobile-First stylesheet
├── tsconfig.json         # Strict TypeScript compiler configuration
└── package.json          # Dev dependencies (TypeScript)
```

### 🚀 Running Locally

1. Clone the repository and install dev dependencies:

```bash
git clone https://github.com/Juan-s-moreira/Sinais-Em-Foco.git
cd Sinais-Em-Foco
npm install
```

2. Compile TypeScript into `dist/`:

```bash
npx tsc
```

3. Serve the root folder with a local HTTP server (e.g., VS Code **Live Server** or `npx serve .`), since native ES modules (`<script type="module">`) require HTTP rather than opening via `file://`.

### 🖼️ Adding Illustrations or New Signs

- To replace a **Greetings** or **Interactions** placeholder with a real image or GIF:
  1. Place the asset at the path defined in `mediaSrc` (e.g., `assets/greetings/bom-dia.png` or `assets/interactions/onde-fica.png`).
  2. Change `mediaStatus` from `'placeholder'` to `'ready'` for that item in `src/greetings.ts` or `src/interactions.ts`.
  3. Run `npx tsc` to rebuild `dist/`.

### 🤝 Contributing

Contributions are welcome! Feel free to open an issue, submit a pull request, or reach out via:

- **GitHub:** [Juan-s-moreira](https://github.com/Juan-s-moreira)
- **LinkedIn:** [juan-s-moreira](https://www.linkedin.com/in/juan-s-moreira/)
- **Email:** juan.moreira62@outlook.com

### 📄 License

This project is licensed under the **MIT** License.
