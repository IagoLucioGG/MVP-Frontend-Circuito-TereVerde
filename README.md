# 🌿 Circuito Terê Verde

Plataforma web para promover o ecoturismo em Teresópolis-RJ, oferecendo informações sobre os parques naturais, trilhas, biodiversidade e eventos da região.

## 👥 Equipe

| Matrícula | Nome Completo | Papel |
|-----------|----------------|-------|
| 6003958 | Iago Lucio Pereira de Carvalho | Desenvolvedor Front-End |
| 6016858 | Roni Febrone de Almeida | Desenvolvedor Front-End / Apresentação |
| 6011842 | Lucas Fontela de Souza | Desenvolvedor Front-End |

## 📋 Situação-Problema Escolhida

**Situação-Problema #1: Circuito Terê Verde**

Teresópolis possui três importantes unidades de conservação — o **Parque Nacional da Serra dos Órgãos**, o **Parque Estadual dos Três Picos** e o **Parque Natural Municipal Montanhas de Teresópolis** — que atraem turistas em busca de natureza e atividades ao ar livre.

Atualmente, não existe uma plataforma centralizada que reúna informações atualizadas sobre biodiversidade, trilhas, cachoeiras, eventos e condições das atrações naturais desses parques. O projeto **Circuito Terê Verde** visa preencher essa lacuna, criando uma solução digital que permita à população acessar essas informações de forma eficiente e conveniente.

## 🎯 MVP Definido

O MVP consiste em um **website responsivo** com interface amigável composto por **3 telas**:

1. **Home** — Página de boas-vindas com visão geral dos parques e destaques das atrações
2. **Trilhas e Parques** — Informações detalhadas sobre trilhas, cachoeiras e biodiversidade de cada parque
3. **Painel Administrativo** — Tela de login e área restrita para gestão de eventos e disponibilidade

### Objetivos do Produto

- Centralizar informações sobre os três parques de Teresópolis em uma única plataforma
- Facilitar o acesso a dados sobre trilhas, biodiversidade, cachoeiras e eventos
- Permitir que administradores mantenham o conteúdo atualizado
- Contribuir para a Educação Ambiental e o turismo consciente na região

### Benefícios

- Acesso rápido e organizado a informações dos parques
- Promoção do ecoturismo na região de Teresópolis
- Gestão simplificada de eventos e disponibilidade pelos administradores
- Experiência de navegação intuitiva para todos os perfis de usuário

## 👤 Público-Alvo

- **Visitantes/Turistas:** Pessoas que buscam informações sobre trilhas, biodiversidade, cachoeiras e eventos nos parques de Teresópolis para planejar suas visitas
- **Administradores dos Parques:** Responsáveis por manter o site atualizado com informações sobre eventos, horários e novidades

## 😟 Dores do Público-Alvo

| Público | Dores |
|---------|-------|
| Visitantes | Informações sobre os parques estão espalhadas em diversos sites e redes sociais, dificultando o planejamento |
| Visitantes | Falta de dados atualizados sobre condições das trilhas, horários e eventos disponíveis |
| Visitantes | Dificuldade em conhecer todas as opções de trilhas, cachoeiras e atrações da região |
| Administradores | Ausência de uma ferramenta centralizada para divulgar eventos e atualizações |
| Administradores | Dificuldade em comunicar mudanças de horários e disponibilidade ao público |

## 🛠️ Tecnologias Utilizadas

| Tecnologia | Uso |
|------------|-----|
| **Vue.js 3** | Framework JavaScript para construção da interface |
| **Vue Router** | Navegação entre as telas do MVP |
| **CSS Puro** | Estilização das páginas |
| **JavaScript** | Lógica e interatividade do front-end |
| **Vite** | Ferramenta de build e servidor de desenvolvimento |
| **Figma** | Prototipação das telas |

## 🎨 Prototipação

- **Ferramenta utilizada:** Figma
- **Telas prototipadas:**
  1. Home (página de boas-vindas)
  2. Trilhas e Parques (detalhes das atrações)
  3. Painel Administrativo (login e gestão)
- **Protótipo interativo (Figma):** [Frontend Circuito Terê Verde — Protótipo](https://www.figma.com/proto/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=2-2&p=f&t=2pktqOdHGdOEwfBL-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2)

- **Design interativo (Figma):** [Frontend Circuito Terê Verde — Design](https://www.figma.com/design/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=0-1&p=f&t=Wc01TYDTBxU3wDkj-0)
- **Exportações estáticas:** pasta [`docs/prototipos/`](docs/prototipos/)
  - `01-home.png`
  - `02-trilhas-e-parques.png`
  - `03-admin-login.png`
  - `03-admin-painel.png`

## 🎤 Apresentação Online (Pitch)

- **Responsável pela apresentação:** Roni Febrone de Almeida
- **Demonstração do protótipo:** [Abrir protótipo no Figma](https://www.figma.com/proto/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=2-2&p=f&t=2pktqOdHGdOEwfBL-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2)

- **Design do protótipo caso não consiga abrir o protótipo direto:** [Abrir design no Figma](https://www.figma.com/design/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=0-1&p=f&t=Wc01TYDTBxU3wDkj-0)
- **Demonstração do MVP (código):** executar localmente conforme instruções abaixo

## 🚀 Como Executar Localmente

```bash
# Clone o repositório
git clone https://github.com/IagoLucioGG/MVP-Frontend-Circuito-TereVerde.git

# Acesse a pasta do projeto
cd MVP-Frontend-Circuito-TereVerde

# Instale as dependências
npm install

# Execute o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:5173`

### Build de produção

```bash
npm run build
npm run preview
```

### Acesso ao painel administrativo (simulado)

| Campo | Valor |
|-------|-------|
| E-mail | `admin@tereverde.com` |
| Senha | `admin123` |

## 📁 Estrutura do Projeto

```
MVP-Frontend-Circuito-TereVerde/
├── docs/
│   ├── requisitos.md              # Requisitos funcionais e não-funcionais
│   ├── requisitos.csv             # Requisitos em formato CSV
│   └── prototipos/                # Exportações e referência de protótipo
├── public/                        # Imagens e assets estáticos
├── scripts/
│   └── capture-prototipos.mjs     # Script para gerar PNGs das telas
├── src/
│   ├── views/                     # Telas: Home, Trilhas, Admin
│   ├── router/                    # Rotas do Vue Router
│   ├── store/                     # Estado compartilhado (localStorage)
│   ├── App.vue
│   ├── main.js
│   └── style.css
├── index.html
├── vite.config.js
├── package.json
└── README.md
```

## 📄 Documentação

- [Requisitos Funcionais e Não-Funcionais](docs/requisitos.md)
- [Protótipos das Telas](docs/prototipos/)
- [Protótipo interativo no Figma](https://www.figma.com/proto/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=2-2&p=f&t=2pktqOdHGdOEwfBL-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=2%3A2)
- [Design interativo no Figma](https://www.figma.com/design/7QMOANhnE6DLRzo9AoNsNi/Frontend-Circuito-TereVerde?node-id=0-1&p=f&t=Wc01TYDTBxU3wDkj-0)

## 📝 Licença

Projeto acadêmico desenvolvido para fins educacionais.
