<template>
  <div class="container">
    <!-- Login -->
    <div v-if="!logado" class="login-box">
      <h1>🔒 Painel Administrativo</h1>
      <p>Faça login para acessar a área restrita.</p>
      <div v-if="loginErro" class="error-msg" style="margin-bottom:1rem">{{ loginErro }}</div>
      <form @submit.prevent="fazerLogin">
        <div class="form-group">
          <label for="email">E-mail *</label>
          <input type="email" id="email" v-model="email" placeholder="admin@tereverde.com">
          <span class="error-msg" v-if="erros.email">{{ erros.email }}</span>
        </div>
        <div class="form-group">
          <label for="senha">Senha *</label>
          <input type="password" id="senha" v-model="senha" placeholder="Digite sua senha">
          <span class="error-msg" v-if="erros.senha">{{ erros.senha }}</span>
        </div>
        <button type="submit" class="btn btn-primary">Entrar</button>
      </form>
      <p class="dica">Dica: use <strong>admin@tereverde.com</strong> / <strong>admin123</strong></p>
    </div>

    <!-- Painel -->
    <div v-else>
      <div class="painel-header">
        <h1>📋 Painel Administrativo</h1>
        <button class="btn btn-danger" @click="fazerLogout">Sair</button>
      </div>

      <div v-if="mensagemSucesso" class="success-msg">{{ mensagemSucesso }}</div>

      <!-- Abas -->
      <div class="tabs">
        <button :class="['tab', { active: abaAtiva === 'eventos' }]" @click="abaAtiva = 'eventos'">📅 Eventos</button>
        <button :class="['tab', { active: abaAtiva === 'trilhas' }]" @click="abaAtiva = 'trilhas'">🥾 Trilhas</button>
        <button :class="['tab', { active: abaAtiva === 'novidades' }]" @click="abaAtiva = 'novidades'">📢 Novidades</button>
        <button :class="['tab', { active: abaAtiva === 'horarios' }]" @click="abaAtiva = 'horarios'">🕐 Horários</button>
      </div>

      <!-- ==================== EVENTOS ==================== -->
      <div v-if="abaAtiva === 'eventos'">
        <section class="form-section">
          <h2>{{ editandoEventoIndex !== null ? 'Editar Evento' : 'Novo Evento' }}</h2>
          <form @submit.prevent="salvarEvento">
            <div class="form-row">
              <div class="form-group">
                <label>Nome *</label>
                <input type="text" v-model="evento.nome" placeholder="Nome do evento">
                <span class="error-msg" v-if="errosEvento.nome">{{ errosEvento.nome }}</span>
              </div>
              <div class="form-group">
                <label>Data *</label>
                <input type="date" v-model="evento.data">
                <span class="error-msg" v-if="errosEvento.data">{{ errosEvento.data }}</span>
              </div>
            </div>
            <div class="form-group">
              <label>Descrição *</label>
              <textarea v-model="evento.descricao" rows="2" placeholder="Descrição do evento"></textarea>
              <span class="error-msg" v-if="errosEvento.descricao">{{ errosEvento.descricao }}</span>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Local *</label>
                <select v-model="evento.local">
                  <option value="">Selecione o parque</option>
                  <option v-for="p in parquesNomes" :key="p">{{ p }}</option>
                </select>
                <span class="error-msg" v-if="errosEvento.local">{{ errosEvento.local }}</span>
              </div>
              <div class="form-group">
                <label>Horário *</label>
                <input type="text" v-model="evento.horario" placeholder="Ex: 08:00 - 17:00">
                <span class="error-msg" v-if="errosEvento.horario">{{ errosEvento.horario }}</span>
              </div>
              <div class="form-group">
                <label>Disponibilidade</label>
                <select v-model="evento.disponibilidade">
                  <option>Disponível</option>
                  <option>Lotado</option>
                  <option>Cancelado</option>
                </select>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editandoEventoIndex !== null ? 'Atualizar' : 'Salvar' }}</button>
              <button type="button" class="btn btn-cancel" v-if="editandoEventoIndex !== null" @click="cancelarEvento">Cancelar</button>
            </div>
          </form>
        </section>

        <section>
          <h2>Eventos Cadastrados ({{ store.eventos.length }})</h2>
          <p v-if="store.eventos.length === 0" class="sem-dados">Nenhum evento cadastrado.</p>
          <div class="cards">
            <div class="card" v-for="(ev, i) in store.eventos" :key="i">
              <h3>{{ ev.nome }}</h3>
              <p>{{ ev.descricao }}</p>
              <p class="card-info"><strong>Data:</strong> {{ formatarData(ev.data) }}</p>
              <p class="card-info"><strong>Local:</strong> {{ ev.local }}</p>
              <p class="card-info"><strong>Horário:</strong> {{ ev.horario }}</p>
              <p class="card-info"><strong>Status:</strong> <span :class="'status-' + ev.disponibilidade.toLowerCase()">{{ ev.disponibilidade }}</span></p>
              <div class="card-actions">
                <button class="btn btn-primary btn-sm" @click="editarEvento(i)">Editar</button>
                <button class="btn btn-danger btn-sm" @click="excluirEvento(i)">Excluir</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== TRILHAS ==================== -->
      <div v-if="abaAtiva === 'trilhas'">
        <section class="form-section">
          <h2>{{ editandoTrilhaIndex !== null ? 'Editar Trilha' : 'Nova Trilha' }}</h2>
          <form @submit.prevent="salvarTrilha">
            <div class="form-row">
              <div class="form-group">
                <label>Nome *</label>
                <input type="text" v-model="trilha.nome" placeholder="Nome da trilha">
                <span class="error-msg" v-if="errosTrilha.nome">{{ errosTrilha.nome }}</span>
              </div>
              <div class="form-group">
                <label>Parque *</label>
                <select v-model="trilha.parque">
                  <option value="">Selecione o parque</option>
                  <option v-for="p in parquesNomes" :key="p">{{ p }}</option>
                </select>
                <span class="error-msg" v-if="errosTrilha.parque">{{ errosTrilha.parque }}</span>
              </div>
            </div>
            <div class="form-group">
              <label>Descrição *</label>
              <textarea v-model="trilha.descricao" rows="2" placeholder="Descrição da trilha"></textarea>
              <span class="error-msg" v-if="errosTrilha.descricao">{{ errosTrilha.descricao }}</span>
            </div>
            <div class="form-row">
              <div class="form-group">
                <label>Dificuldade *</label>
                <select v-model="trilha.dificuldade">
                  <option value="">Selecione</option>
                  <option>Fácil</option>
                  <option>Moderada</option>
                  <option>Difícil</option>
                </select>
                <span class="error-msg" v-if="errosTrilha.dificuldade">{{ errosTrilha.dificuldade }}</span>
              </div>
              <div class="form-group">
                <label>Distância *</label>
                <input type="text" v-model="trilha.distancia" placeholder="Ex: 5 km">
                <span class="error-msg" v-if="errosTrilha.distancia">{{ errosTrilha.distancia }}</span>
              </div>
              <div class="form-group">
                <label>Duração *</label>
                <input type="text" v-model="trilha.duracao" placeholder="Ex: 3 horas">
                <span class="error-msg" v-if="errosTrilha.duracao">{{ errosTrilha.duracao }}</span>
              </div>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editandoTrilhaIndex !== null ? 'Atualizar' : 'Salvar' }}</button>
              <button type="button" class="btn btn-cancel" v-if="editandoTrilhaIndex !== null" @click="cancelarTrilha">Cancelar</button>
            </div>
          </form>
        </section>

        <section>
          <h2>Trilhas Cadastradas ({{ store.trilhas.length }})</h2>
          <p v-if="store.trilhas.length === 0" class="sem-dados">Nenhuma trilha cadastrada.</p>
          <div class="cards">
            <div class="card" v-for="(tr, i) in store.trilhas" :key="i">
              <h3>{{ tr.nome }}</h3>
              <p>{{ tr.descricao }}</p>
              <p class="card-info"><strong>Parque:</strong> {{ tr.parque }}</p>
              <p class="card-info"><strong>Dificuldade:</strong> <span :class="'dificuldade-' + tr.dificuldade.toLowerCase()">{{ tr.dificuldade }}</span></p>
              <p class="card-info"><strong>Distância:</strong> {{ tr.distancia }}</p>
              <p class="card-info"><strong>Duração:</strong> {{ tr.duracao }}</p>
              <div class="card-actions">
                <button class="btn btn-primary btn-sm" @click="editarTrilha(i)">Editar</button>
                <button class="btn btn-danger btn-sm" @click="excluirTrilha(i)">Excluir</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== NOVIDADES ==================== -->
      <div v-if="abaAtiva === 'novidades'">
        <section class="form-section">
          <h2>{{ editandoNovidadeIndex !== null ? 'Editar Novidade' : 'Nova Novidade' }}</h2>
          <form @submit.prevent="salvarNovidade">
            <div class="form-row">
              <div class="form-group">
                <label>Título *</label>
                <input type="text" v-model="novidade.titulo" placeholder="Título da novidade">
                <span class="error-msg" v-if="errosNovidade.titulo">{{ errosNovidade.titulo }}</span>
              </div>
              <div class="form-group">
                <label>Data *</label>
                <input type="date" v-model="novidade.data">
                <span class="error-msg" v-if="errosNovidade.data">{{ errosNovidade.data }}</span>
              </div>
            </div>
            <div class="form-group">
              <label>Conteúdo *</label>
              <textarea v-model="novidade.conteudo" rows="3" placeholder="Conteúdo da novidade"></textarea>
              <span class="error-msg" v-if="errosNovidade.conteudo">{{ errosNovidade.conteudo }}</span>
            </div>
            <div class="form-group">
              <label>Parque *</label>
              <select v-model="novidade.parque">
                <option value="">Selecione o parque</option>
                <option v-for="p in parquesNomes" :key="p">{{ p }}</option>
              </select>
              <span class="error-msg" v-if="errosNovidade.parque">{{ errosNovidade.parque }}</span>
            </div>
            <div class="form-actions">
              <button type="submit" class="btn btn-primary">{{ editandoNovidadeIndex !== null ? 'Atualizar' : 'Salvar' }}</button>
              <button type="button" class="btn btn-cancel" v-if="editandoNovidadeIndex !== null" @click="cancelarNovidade">Cancelar</button>
            </div>
          </form>
        </section>

        <section>
          <h2>Novidades Cadastradas ({{ store.novidades.length }})</h2>
          <p v-if="store.novidades.length === 0" class="sem-dados">Nenhuma novidade cadastrada.</p>
          <div class="cards">
            <div class="card" v-for="(nov, i) in store.novidades" :key="i">
              <h3>{{ nov.titulo }}</h3>
              <p>{{ nov.conteudo }}</p>
              <p class="card-info"><strong>Data:</strong> {{ formatarData(nov.data) }}</p>
              <p class="card-info"><strong>Parque:</strong> {{ nov.parque }}</p>
              <div class="card-actions">
                <button class="btn btn-primary btn-sm" @click="editarNovidade(i)">Editar</button>
                <button class="btn btn-danger btn-sm" @click="excluirNovidade(i)">Excluir</button>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- ==================== HORÁRIOS ==================== -->
      <div v-if="abaAtiva === 'horarios'">
        <section class="form-section">
          <h2>Horários e Disponibilidade dos Parques</h2>
          <div v-for="(h, i) in store.horarios" :key="i" class="horario-item">
            <h3>{{ h.parque }}</h3>
            <div class="form-row">
              <div class="form-group">
                <label>Horário de funcionamento</label>
                <input type="text" v-model="store.horarios[i].horario" placeholder="Ex: 08:00 - 17:00">
              </div>
              <div class="form-group">
                <label>Status</label>
                <select v-model="store.horarios[i].status">
                  <option>Aberto</option>
                  <option>Fechado</option>
                  <option>Manutenção</option>
                </select>
              </div>
            </div>
          </div>
          <button class="btn btn-primary" @click="salvarHorarios">Salvar Horários</button>
        </section>
      </div>
    </div>
  </div>
</template>

<script>
import { store } from '../store'

const eventoVazio = () => ({ nome: '', descricao: '', data: '', local: '', horario: '', disponibilidade: 'Disponível' })
const trilhaVazia = () => ({ nome: '', parque: '', dificuldade: '', distancia: '', duracao: '', descricao: '', imagem: '' })
const novidadeVazia = () => ({ titulo: '', conteudo: '', data: '', parque: '' })

export default {
  name: 'Admin',
  data() {
    return {
      store,
      logado: false,
      email: '',
      senha: '',
      loginErro: '',
      erros: {},
      mensagemSucesso: '',
      abaAtiva: 'eventos',
      parquesNomes: [
        'Parque Nacional da Serra dos Órgãos',
        'Parque Estadual dos Três Picos',
        'Parque Natural Municipal Montanhas de Teresópolis'
      ],
      // Eventos
      evento: eventoVazio(),
      errosEvento: {},
      editandoEventoIndex: null,
      // Trilhas
      trilha: trilhaVazia(),
      errosTrilha: {},
      editandoTrilhaIndex: null,
      // Novidades
      novidade: novidadeVazia(),
      errosNovidade: {},
      editandoNovidadeIndex: null
    }
  },
  methods: {
    // === Login ===
    fazerLogin() {
      this.erros = {}
      this.loginErro = ''
      if (!this.email) this.erros.email = 'E-mail é obrigatório'
      if (!this.senha) this.erros.senha = 'Senha é obrigatória'
      if (Object.keys(this.erros).length > 0) return
      if (this.email === 'admin@tereverde.com' && this.senha === 'admin123') {
        this.logado = true
      } else {
        this.loginErro = 'E-mail ou senha inválidos.'
      }
    },
    fazerLogout() {
      this.logado = false
      this.email = ''
      this.senha = ''
    },

    // === Eventos ===
    salvarEvento() {
      this.errosEvento = {}
      if (!this.evento.nome.trim()) this.errosEvento.nome = 'Obrigatório'
      if (!this.evento.descricao.trim()) this.errosEvento.descricao = 'Obrigatório'
      if (!this.evento.data) this.errosEvento.data = 'Obrigatório'
      if (!this.evento.local) this.errosEvento.local = 'Obrigatório'
      if (!this.evento.horario.trim()) this.errosEvento.horario = 'Obrigatório'
      if (Object.keys(this.errosEvento).length > 0) return

      if (this.editandoEventoIndex !== null) {
        this.store.eventos.splice(this.editandoEventoIndex, 1, { ...this.evento })
        this.mostrarSucesso('Evento atualizado!')
        this.editandoEventoIndex = null
      } else {
        this.store.eventos.push({ ...this.evento })
        this.mostrarSucesso('Evento cadastrado!')
      }
      this.evento = eventoVazio()
    },
    editarEvento(i) {
      this.evento = { ...this.store.eventos[i] }
      this.editandoEventoIndex = i
      this.errosEvento = {}
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    excluirEvento(i) {
      this.store.eventos.splice(i, 1)
      this.mostrarSucesso('Evento excluído!')
      if (this.editandoEventoIndex === i) this.cancelarEvento()
    },
    cancelarEvento() {
      this.editandoEventoIndex = null
      this.evento = eventoVazio()
      this.errosEvento = {}
    },

    // === Trilhas ===
    salvarTrilha() {
      this.errosTrilha = {}
      if (!this.trilha.nome.trim()) this.errosTrilha.nome = 'Obrigatório'
      if (!this.trilha.parque) this.errosTrilha.parque = 'Obrigatório'
      if (!this.trilha.descricao.trim()) this.errosTrilha.descricao = 'Obrigatório'
      if (!this.trilha.dificuldade) this.errosTrilha.dificuldade = 'Obrigatório'
      if (!this.trilha.distancia.trim()) this.errosTrilha.distancia = 'Obrigatório'
      if (!this.trilha.duracao.trim()) this.errosTrilha.duracao = 'Obrigatório'
      if (Object.keys(this.errosTrilha).length > 0) return

      if (this.editandoTrilhaIndex !== null) {
        this.store.trilhas.splice(this.editandoTrilhaIndex, 1, { ...this.trilha })
        this.mostrarSucesso('Trilha atualizada!')
        this.editandoTrilhaIndex = null
      } else {
        this.store.trilhas.push({ ...this.trilha })
        this.mostrarSucesso('Trilha cadastrada!')
      }
      this.trilha = trilhaVazia()
    },
    editarTrilha(i) {
      this.trilha = { ...this.store.trilhas[i] }
      this.editandoTrilhaIndex = i
      this.errosTrilha = {}
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    excluirTrilha(i) {
      this.store.trilhas.splice(i, 1)
      this.mostrarSucesso('Trilha excluída!')
      if (this.editandoTrilhaIndex === i) this.cancelarTrilha()
    },
    cancelarTrilha() {
      this.editandoTrilhaIndex = null
      this.trilha = trilhaVazia()
      this.errosTrilha = {}
    },

    // === Novidades ===
    salvarNovidade() {
      this.errosNovidade = {}
      if (!this.novidade.titulo.trim()) this.errosNovidade.titulo = 'Obrigatório'
      if (!this.novidade.conteudo.trim()) this.errosNovidade.conteudo = 'Obrigatório'
      if (!this.novidade.data) this.errosNovidade.data = 'Obrigatório'
      if (!this.novidade.parque) this.errosNovidade.parque = 'Obrigatório'
      if (Object.keys(this.errosNovidade).length > 0) return

      if (this.editandoNovidadeIndex !== null) {
        this.store.novidades.splice(this.editandoNovidadeIndex, 1, { ...this.novidade })
        this.mostrarSucesso('Novidade atualizada!')
        this.editandoNovidadeIndex = null
      } else {
        this.store.novidades.push({ ...this.novidade })
        this.mostrarSucesso('Novidade cadastrada!')
      }
      this.novidade = novidadeVazia()
    },
    editarNovidade(i) {
      this.novidade = { ...this.store.novidades[i] }
      this.editandoNovidadeIndex = i
      this.errosNovidade = {}
      window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    excluirNovidade(i) {
      this.store.novidades.splice(i, 1)
      this.mostrarSucesso('Novidade excluída!')
      if (this.editandoNovidadeIndex === i) this.cancelarNovidade()
    },
    cancelarNovidade() {
      this.editandoNovidadeIndex = null
      this.novidade = novidadeVazia()
      this.errosNovidade = {}
    },

    // === Horários ===
    salvarHorarios() {
      this.mostrarSucesso('Horários salvos!')
    },

    // === Utilitários ===
    mostrarSucesso(msg) {
      this.mensagemSucesso = msg
      setTimeout(() => { this.mensagemSucesso = '' }, 3000)
    },
    formatarData(data) {
      if (!data) return ''
      const [ano, mes, dia] = data.split('-')
      return `${dia}/${mes}/${ano}`
    }
  }
}
</script>

<style scoped>
h1, h2 {
  color: var(--verde-escuro);
}

/* Login */
.login-box {
  max-width: 450px;
  margin: 2rem auto;
  padding: 2rem;
  border: 1px solid #d4e8c2;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(74, 140, 58, 0.1);
  background-color: var(--branco);
}

.login-box h1 { margin-bottom: 0.5rem; }
.login-box form { margin-top: 1.5rem; }

.dica {
  margin-top: 1.5rem;
  font-size: 0.85rem;
  color: var(--cinza);
  text-align: center;
}

/* Painel */
.painel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

/* Abas */
.tabs {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1.5rem;
  flex-wrap: wrap;
}

.tab {
  padding: 0.6rem 1.2rem;
  border: 1px solid #d4e8c2;
  border-radius: 20px;
  background: var(--branco);
  cursor: pointer;
  font-size: 0.95rem;
  transition: all 0.2s;
}

.tab:hover {
  background-color: var(--verde-bg);
}

.tab.active {
  background-color: var(--verde-medio);
  color: var(--branco);
  border-color: var(--verde-medio);
}

/* Formulários */
.form-section {
  background-color: var(--branco);
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #d4e8c2;
  margin-bottom: 2rem;
}

.form-section h2 { margin-bottom: 1rem; }

.form-row {
  display: flex;
  gap: 1rem;
}

.form-row .form-group {
  flex: 1;
}

.form-actions {
  display: flex;
  gap: 0.8rem;
  margin-top: 0.5rem;
}

.btn-cancel {
  background-color: var(--cinza-claro);
  color: var(--texto);
  border: 1px solid #ccc;
}

.btn-cancel:hover {
  background-color: #e0e0e0;
}

.btn-sm {
  padding: 0.4rem 1rem;
  font-size: 0.9rem;
}

/* Cards */
.card-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}

.card-info {
  font-size: 0.9rem;
  color: var(--cinza);
  margin-top: 0.2rem;
}

.sem-dados {
  color: var(--cinza);
  font-style: italic;
}

/* Horários */
.horario-item {
  padding: 1rem;
  margin-bottom: 1rem;
  background-color: var(--verde-bg);
  border-radius: 8px;
}

.horario-item h3 {
  color: var(--verde-escuro);
  margin-bottom: 0.8rem;
  font-size: 1rem;
}

/* Status */
.status-disponível { color: var(--verde-medio); font-weight: bold; }
.status-lotado { color: #e65100; font-weight: bold; }
.status-cancelado { color: #c62828; font-weight: bold; }

.dificuldade-fácil { color: var(--verde-medio); font-weight: bold; }
.dificuldade-moderada { color: #e6a817; font-weight: bold; }
.dificuldade-difícil { color: #c62828; font-weight: bold; }

@media (max-width: 768px) {
  .form-row {
    flex-direction: column;
    gap: 0;
  }
  .tabs {
    gap: 0.3rem;
  }
  .tab {
    font-size: 0.85rem;
    padding: 0.5rem 0.8rem;
  }
}
</style>
