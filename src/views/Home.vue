<template>
  <div>
    <section class="hero">
      <div class="hero-overlay">
        <h1>🌿 Bem-vindo ao Circuito Terê Verde</h1>
        <p>Descubra as belezas naturais de Teresópolis — trilhas, cachoeiras, biodiversidade e muito mais!</p>
        <router-link to="/trilhas" class="btn hero-btn">Explorar Trilhas e Parques</router-link>
      </div>
    </section>

    <!-- Novidades -->
    <section class="container" v-if="novidades.length">
      <h2>📢 Novidades</h2>
      <div class="novidades-lista">
        <div class="novidade-item" v-for="nov in novidades" :key="nov.titulo">
          <span class="novidade-data">{{ formatarData(nov.data) }}</span>
          <strong>{{ nov.titulo }}</strong>
          <p>{{ nov.conteudo }}</p>
          <span class="novidade-parque">📍 {{ nov.parque }}</span>
        </div>
      </div>
    </section>

    <!-- Parques -->
    <section class="container">
      <h2>🏞️ Nossos Parques</h2>
      <div class="cards">
        <div class="card" v-for="parque in parques" :key="parque.nome">
          <img :src="parque.imagem" :alt="parque.nome" class="card-img">
          <h3>{{ parque.nome }}</h3>
          <p>{{ parque.descricao }}</p>
          <p class="card-info"><strong>Altitude:</strong> {{ parque.altitude }}</p>
          <p class="card-info">
            <strong>Status:</strong>
            <span :class="'status-' + getStatusParque(parque.nome).toLowerCase()">
              {{ getStatusParque(parque.nome) }}
            </span>
          </p>
          <p class="card-info"><strong>Horário:</strong> {{ getHorarioParque(parque.nome) }}</p>
          <router-link to="/trilhas" class="btn btn-primary" style="margin-top: 0.8rem;">Ver detalhes</router-link>
        </div>
      </div>
    </section>

    <!-- Eventos -->
    <section class="container">
      <h2>📅 Próximos Eventos</h2>
      <p v-if="eventosDisponiveis.length === 0" class="sem-dados">Nenhum evento disponível no momento.</p>
      <div class="cards">
        <div class="card" v-for="evento in eventosDisponiveis" :key="evento.nome">
          <h3>{{ evento.nome }}</h3>
          <p>{{ evento.descricao }}</p>
          <p class="card-info"><strong>Data:</strong> {{ formatarData(evento.data) }}</p>
          <p class="card-info"><strong>Local:</strong> {{ evento.local }}</p>
          <p class="card-info"><strong>Horário:</strong> {{ evento.horario }}</p>
          <p class="card-info">
            <strong>Status:</strong>
            <span :class="'status-' + evento.disponibilidade.toLowerCase()">{{ evento.disponibilidade }}</span>
          </p>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { store } from '../store'

export default {
  name: 'Home',
  data() {
    return {
      store,
      parques: [
        {
          nome: 'Parque Nacional da Serra dos Órgãos',
          descricao: 'Um dos parques mais visitados do Brasil, famoso pelo Dedo de Deus e trilhas desafiadoras como a Travessia Petrópolis-Teresópolis.',
          altitude: '1.100m a 2.263m',
          imagem: '/dedoDeus.jpg'
        },
        {
          nome: 'Parque Estadual dos Três Picos',
          descricao: 'Maior unidade de conservação do estado do Rio de Janeiro, com rica biodiversidade e o pico mais alto da Serra do Mar.',
          altitude: 'Até 2.310m',
          imagem: '/360_F_445747601_2LmMJEuVuHQ6Ecag6IoPLsdU9IDSJqX4.jpg'
        },
        {
          nome: 'Parque Natural Municipal Montanhas de Teresópolis',
          descricao: 'Área de proteção ambiental com trilhas acessíveis, cachoeiras e atividades de educação ambiental.',
          altitude: '900m a 1.800m',
          imagem: '/Teresópolis cinco trilhas para fazer no Parque Nacional da Serra dos Órgãos 1.jpg'
        }
      ]
    }
  },
  computed: {
    novidades() {
      return this.store.novidades
    },
    eventosDisponiveis() {
      return this.store.eventos.filter(e => e.disponibilidade !== 'Cancelado')
    }
  },
  methods: {
    formatarData(data) {
      if (!data) return ''
      const [ano, mes, dia] = data.split('-')
      return `${dia}/${mes}/${ano}`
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
.hero {
  background-image: url('/360_F_445747601_2LmMJEuVuHQ6Ecag6IoPLsdU9IDSJqX4.jpg');
  background-size: cover;
  background-position: center;
  min-height: 420px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-overlay {
  background: rgba(62, 122, 46, 0.75);
  color: var(--branco);
  text-align: center;
  padding: 3rem 2rem;
  width: 100%;
  min-height: 420px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.hero h1 {
  font-size: 2.4rem;
  margin-bottom: 1rem;
  text-shadow: 0 2px 8px rgba(0,0,0,0.3);
}

.hero p {
  font-size: 1.15rem;
  margin-bottom: 1.5rem;
  opacity: 0.95;
  max-width: 600px;
}

.hero-btn {
  background-color: var(--verde-claro);
  color: var(--verde-escuro);
  font-weight: bold;
  padding: 0.8rem 2rem;
  font-size: 1.05rem;
}

.hero-btn:hover {
  background-color: var(--verde-folha);
}

h2 {
  color: var(--verde-escuro);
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

/* Novidades */
.novidades-lista {
  margin-top: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
}

.novidade-item {
  background: var(--branco);
  border-left: 4px solid var(--verde-claro);
  padding: 1rem 1.2rem;
  border-radius: 0 8px 8px 0;
  box-shadow: 0 1px 4px rgba(0,0,0,0.06);
}

.novidade-item p {
  margin: 0.3rem 0;
  color: var(--cinza);
}

.novidade-data {
  font-size: 0.8rem;
  color: var(--verde-medio);
  margin-right: 0.5rem;
}

.novidade-parque {
  font-size: 0.85rem;
  color: var(--verde-escuro);
}

/* Status */
.status-aberto, .status-disponível { color: var(--verde-medio); font-weight: bold; }
.status-fechado, .status-lotado { color: #e65100; font-weight: bold; }
.status-cancelado, .status-manutenção { color: #c62828; font-weight: bold; }
</style>
