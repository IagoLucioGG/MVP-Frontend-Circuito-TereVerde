<template>
  <div class="container">
    <h1>🥾 Trilhas e Parques</h1>
    <p>Conheça as trilhas, cachoeiras e a biodiversidade dos parques de Teresópolis.</p>

    <div class="filtro">
      <label for="filtroParque">Filtrar por parque:</label>
      <select id="filtroParque" v-model="filtroSelecionado">
        <option value="todos">Todos os parques</option>
        <option v-for="nome in nomesParques" :key="nome" :value="nome">{{ nome }}</option>
      </select>
    </div>

    <section v-for="parque in parquesFiltrados" :key="parque.nome" class="parque-section">
      <div class="parque-header">
        <img :src="store.imagensParques[parque.nome]" :alt="parque.nome" class="parque-img">
        <div>
          <h2>{{ parque.nome }}</h2>
          <p>{{ parque.descricao }}</p>
          <p class="card-info">
            <strong>Status:</strong>
            <span :class="'status-' + getStatusParque(parque.nome).toLowerCase()">{{ getStatusParque(parque.nome) }}</span>
            &nbsp;|&nbsp;
            <strong>Horário:</strong> {{ getHorarioParque(parque.nome) }}
          </p>
        </div>
      </div>

      <h3>🥾 Trilhas</h3>
      <p v-if="getTrilhasParque(parque.nome).length === 0" class="sem-dados">Nenhuma trilha cadastrada para este parque.</p>
      <div class="cards">
        <div class="card" v-for="trilha in getTrilhasParque(parque.nome)" :key="trilha.nome">
          <img :src="trilha.imagem" :alt="trilha.nome" class="card-img" v-if="trilha.imagem">
          <h3>{{ trilha.nome }}</h3>
          <p>{{ trilha.descricao }}</p>
          <p class="card-info"><strong>Dificuldade:</strong>
            <span :class="'dificuldade-' + trilha.dificuldade.toLowerCase()">{{ trilha.dificuldade }}</span>
          </p>
          <p class="card-info"><strong>Distância:</strong> {{ trilha.distancia }}</p>
          <p class="card-info"><strong>Duração:</strong> {{ trilha.duracao }}</p>
        </div>
      </div>

      <h3>💧 Cachoeiras</h3>
      <div class="cards">
        <div class="card" v-for="cachoeira in parque.cachoeiras" :key="cachoeira.nome">
          <h3>{{ cachoeira.nome }}</h3>
          <p>{{ cachoeira.descricao }}</p>
        </div>
      </div>

      <h3>🌱 Biodiversidade</h3>
      <div class="bio-tags">
        <span class="tag" v-for="especie in parque.biodiversidade" :key="especie">{{ especie }}</span>
      </div>
    </section>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Trilhas',
  data() {
    return {
      store,
      filtroSelecionado: 'todos',
      parquesInfo: [
        {
          nome: 'Parque Nacional da Serra dos Órgãos',
          descricao: 'Famoso pelo Dedo de Deus, oferece trilhas desafiadoras e paisagens deslumbrantes da Mata Atlântica.',
          cachoeiras: [
            { nome: 'Poço do Caledônia', descricao: 'Piscina natural com águas cristalinas cercada por mata.' },
            { nome: 'Cachoeira Véu da Noiva', descricao: 'Queda d\'água de 20 metros em meio à vegetação densa.' }
          ],
          biodiversidade: ['Tucano-de-bico-preto', 'Jaguatirica', 'Orquídeas', 'Bromélias', 'Sagui-da-serra']
        },
        {
          nome: 'Parque Estadual dos Três Picos',
          descricao: 'Maior unidade de conservação do Rio de Janeiro, com o ponto mais alto da Serra do Mar.',
          cachoeiras: [
            { nome: 'Cachoeira do Jequitibá', descricao: 'Cachoeira de fácil acesso com poço para banho.' },
            { nome: 'Cachoeira do Véu', descricao: 'Queda d\'água em meio a formações rochosas.' }
          ],
          biodiversidade: ['Gavião-pega-macaco', 'Preguiça-de-coleira', 'Palmito-juçara', 'Ipê-amarelo', 'Sapo-flamenguinho']
        },
        {
          nome: 'Parque Natural Municipal Montanhas de Teresópolis',
          descricao: 'Área de proteção com trilhas acessíveis e foco em educação ambiental.',
          cachoeiras: [
            { nome: 'Cachoeira das Pedras', descricao: 'Pequena cachoeira ideal para contemplação e descanso.' }
          ],
          biodiversidade: ['Beija-flor-de-topete', 'Tatu-galinha', 'Samambaias', 'Cedro-rosa', 'Borboleta-azul']
        }
      ]
    }
  },
  computed: {
    nomesParques() {
      return this.parquesInfo.map(p => p.nome)
    },
    parquesFiltrados() {
      if (this.filtroSelecionado === 'todos') return this.parquesInfo
      return this.parquesInfo.filter(p => p.nome === this.filtroSelecionado)
    }
  },
  methods: {
    getTrilhasParque(nomeParque) {
      return this.store.trilhas.filter(t => t.parque === nomeParque)
    },
    getStatusParque(nome) {
      const h = this.store.horarios.find(h => h.parque === nome)
      return h ? h.status : 'Aberto'
    },
    getHorarioParque(nome) {
      const h = this.store.horarios.find(h => h.parque === nome)
      return h ? h.horario : '--'
    }
  }
}
</script>

<style scoped>
h1 {
  color: var(--verde-escuro);
  margin-bottom: 0.5rem;
}

.filtro {
  margin: 1.5rem 0;
  display: flex;
  align-items: center;
  gap: 0.8rem;
}

.filtro select {
  padding: 0.5rem;
  border-radius: 8px;
  border: 1px solid #c5ddb5;
  font-size: 1rem;
}

.parque-section {
  margin-top: 2rem;
  padding: 1.5rem;
  background-color: var(--branco);
  border-radius: 12px;
  border: 1px solid #d4e8c2;
}

.parque-header {
  display: flex;
  gap: 1.5rem;
  align-items: center;
  margin-bottom: 1rem;
}

.parque-img {
  width: 200px;
  height: 140px;
  object-fit: cover;
  border-radius: 10px;
  flex-shrink: 0;
}

.parque-section h2 {
  color: var(--verde-escuro);
  margin-bottom: 0.5rem;
}

.parque-section h3 {
  color: var(--verde-medio);
  margin-top: 1.2rem;
  margin-bottom: 0.5rem;
}

.card-info {
  font-size: 0.9rem;
  color: var(--cinza);
  margin-top: 0.3rem;
}

.sem-dados {
  color: var(--cinza);
  font-style: italic;
}

.dificuldade-fácil { color: var(--verde-medio); font-weight: bold; }
.dificuldade-moderada { color: #e6a817; font-weight: bold; }
.dificuldade-difícil { color: #c62828; font-weight: bold; }

.bio-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.5rem;
}

.tag {
  background-color: var(--verde-claro);
  color: var(--verde-escuro);
  padding: 0.3rem 0.8rem;
  border-radius: 20px;
  font-size: 0.85rem;
  font-weight: 500;
}

.status-aberto, .status-disponível { color: var(--verde-medio); font-weight: bold; }
.status-fechado { color: #e65100; font-weight: bold; }
.status-manutenção { color: #c62828; font-weight: bold; }

@media (max-width: 768px) {
  .parque-header {
    flex-direction: column;
  }
  .parque-img {
    width: 100%;
    height: 200px;
  }
}
</style>
