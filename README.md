# 🇧🇷 Brasil Republicano

[![React](https://img.shields.io/badge/React-19.2-61dafb.svg?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178c6.svg?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6.x-646cff.svg?logo=vite&logoColor=white)](https://vitejs.dev/)
[![GitHub Pages](https://img.shields.io/badge/Deploy-GitHub_Pages-222222.svg?logo=githubpages&logoColor=white)](https://dalhkedu.github.io/brasil-republicano/)
[![CI](https://img.shields.io/badge/CI-GitHub_Actions-2088ff.svg?logo=githubactions&logoColor=white)](.github/workflows/deploy.yml)

**Brasil Republicano** é uma base de dados histórica interativa que documenta a trajetória política do Brasil desde a Proclamação da República (1889) até o presente. A aplicação apresenta a galeria completa dos presidentes brasileiros com análises de espectro político, legado econômico, relações entre Estado e indústria, políticas de distribuição de renda, contexto global de cada mandato e dados eleitorais.

Tematicamente, o projeto funciona como uma linha do tempo crítica da República Brasileira: cada presidente é retratado com objetivos de governo, feitos positivos e negativos, índice de popularidade, situação da inflação e uma leitura do impacto de suas políticas sobre a concentração ou distribuição de riqueza — permitindo ao visitante comparar eras, regimes democráticos e ditaduras em uma única interface.

🔗 **Acesso público:** [https://dalhkedu.github.io/brasil-republicano/](https://dalhkedu.github.io/brasil-republicano/)

---

## 🛠️ Stack Tecnológica

| Camada | Tecnologia | Observação |
| :--- | :--- | :--- |
| **Biblioteca de UI** | React 19 | Componentização, hooks e StrictMode |
| **Linguagem** | TypeScript 5.8 | Tipagem estática de todo o domínio (`types.ts`) |
| **Build Tool** | Vite 6 | Dev server e bundle de produção |
| **Estilização** | Tailwind CSS (CDN) | Utilitários aplicados diretamente nos componentes |
| **Ícones** | lucide-react | Biblioteca de ícones vetoriais |
| **Fonte de dados** | Dataset estático | Base curada em [`services/geminiService.ts`](services/geminiService.ts) — o app é 100% estático, sem chaves de API |
| **Hospedagem** | GitHub Pages | Site estático servido a partir do branch de deploy |
| **CI/CD** | GitHub Actions | Build e publicação automáticos (ver seção abaixo) |

---

## 🚀 Desenvolvimento Local

### Pré-requisitos

- **Node.js** 18 ou superior (recomendado: 20+)
- **npm** 9 ou superior

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/dalhkedu/brasil-republicano.git
cd brasil-republicano

# 2. Instale as dependências
npm install

# 3. Inicie o servidor de desenvolvimento (porta 3000)
npm run dev

# 4. Gere o build de produção (saída em dist/)
npm run build

# 5. Pré-visualize o build de produção localmente
npm run preview
```

> **Nota:** em desenvolvimento (`npm run dev`), a aplicação é servida na raiz (`/`). O caminho base `/brasil-republicano/` é aplicado apenas no build de produção — ver seção de configuração.

---

## ⚙️ Configuração do Base Path (GitHub Pages)

Por ser um **GitHub Pages de projeto** (URL `https://<usuario>.github.io/<repositorio>/`), os assets precisam ser referenciados sob o prefixo do repositório. Isso é controlado em [`vite.config.ts`](vite.config.ts):

```ts
export default defineConfig(({ mode }) => {
  return {
    // Base path para GitHub Pages (nome do repositório)
    base: mode === 'production' ? '/brasil-republicano/' : '/',
    // ...
  };
});
```

Se o nome do repositório mudar, atualize o valor de `base` para o novo caminho.

---

## 🔄 CI/CD — Deploy Automatizado

O fluxo de publicação está definido em [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) e é executado automaticamente a cada `push` na branch `main` (também pode ser disparado manualmente via *Actions → Deploy to GitHub Pages → Run workflow*):

```mermaid
flowchart LR
    A[push na main] --> B[actions/checkout]
    B --> C[actions/setup-node + npm ci]
    C --> D[npm run build]
    D --> E[actions/configure-pages]
    E --> F[upload-pages-artifact - dist/]
    F --> G[actions/deploy-pages]
    G --> H[(dalhkedu.github.io/brasil-republicano)]
```

### Etapas do pipeline

1. **Build** — instala dependências com `npm ci`, executa `npm run build` e publica a pasta `dist/` como artifact.
2. **Deploy** — o job `deploy` consome o artifact e publica no ambiente `github-pages` usando `actions/deploy-pages`.

### Habilitar o Pages (uma única vez)

Em [Settings → Pages](https://github.com/dalhkedu/brasil-republicano/settings/pages), selecione **Source: GitHub Actions**. O repositório deve ser público para o plano gratuito.

---

## 📂 Estrutura do Projeto

```text
brasil-republicano/
├── .github/
│   └── workflows/
│       └── deploy.yml        # Pipeline de build e deploy no GitHub Pages
├── components/
│   ├── PresidentCard.tsx     # Card detalhado de cada presidente na timeline
│   ├── SpectrumChart.tsx     # Gráfico de espectro político (esquerda → direita)
│   ├── LegacyChart.tsx       # Gráfico de legado econômico
│   ├── StatePolicyChart.tsx  # Gráfico de política Estado × Indústria
│   ├── BrazilMap.tsx         # Mapa interativo por estado de origem
│   └── LoadingScreen.tsx     # Tela de carregamento inicial
├── services/
│   └── geminiService.ts      # Base de dados histórica (dataset estático tipado)
├── App.tsx                   # Componente raiz: busca, scroll infinito, scroll-spy
├── index.tsx                 # Bootstrap React (createRoot)
├── index.html                # Shell HTML (Tailwind CDN, fontes, importmap)
├── types.ts                  # Contratos de dados (President, TimelineData, ...)
├── vite.config.ts            # Configuração Vite (base path, alias, env)
└── package.json              # Scripts e dependências
```

### Funcionalidades principais

- 📜 **Timeline completa** dos presidentes do Brasil (1889 → hoje), incluindo mandatos separados e períodos ditatoriais sinalizados.
- 🔎 **Busca instantânea** por nome, partido ou período.
- ♾️ **Carregamento progressivo** (infinite scroll com `IntersectionObserver`).
- 🧭 **Navegação lateral (scroll-spy)** com destaque do presidente em foco.
- 📊 **Três gráficos comparativos**: espectro político, legado econômico e política industrial/estatal.
- 🗺️ **Mapa do Brasil** correlacionando a origem regional dos presidentes.

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Para propor mudanças:

1. **Faça um fork** do repositório e crie uma branch a partir da `main`:
   ```bash
   git checkout -b feat/minha-melhoria
   ```
2. **Desenvolva e valide** localmente com `npm run dev` e `npm run build`.
3. **Mantenha a tipagem** — qualquer novo dado histórico deve seguir os contratos de [`types.ts`](types.ts).
4. **Abra um Pull Request** descrevendo motivação e impacto. Se a mudança envolver conteúdo histórico, cite fontes (registros públicos e enciclopédicos).

### Boas práticas

- Commits descritivos (preferencialmente no padrão *Conventional Commits*: `feat:`, `fix:`, `docs:`...).
- Não versionar segredos — arquivos `.env*` já estão no [`.gitignore`](.gitignore).
- Dados históricos devem ser verificados antes da inclusão no dataset.

---

## 📄 Licença

Este projeto é de uso educacional e informativo. O conteúdo histórico é baseado em registros públicos e enciclopédicos; as análises apresentadas refletem interpretação editorial e não constituem fonte primária oficial.

O código-fonte está disponível para uso, cópia e adaptação, desde que mantido o crédito ao repositório original ([dalhkedu/brasil-republicano](https://github.com/dalhkedu/brasil-republicano)).

---

<p align="center">
  <sub>Brasil Republicano — explore a trajetória política do Brasil desde 1889.</sub>
</p>
