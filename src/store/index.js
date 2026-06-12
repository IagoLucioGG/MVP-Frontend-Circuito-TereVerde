import { reactive, watch } from 'vue'

function carregarDoStorage(chave, padrao) {
  const salvo = localStorage.getItem(chave)
  return salvo ? JSON.parse(salvo) : padrao
}

function salvarNoStorage(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor))
}

const imagensParques = {
  'Parque Nacional da Serra dos Órgãos': '/dedoDeus.jpg',
  'Parque Estadual dos Três Picos': '/360_F_445747601_2LmMJEuVuHQ6Ecag6IoPLsdU9IDSJqX4.jpg',
  'Parque Natural Municipal Montanhas de Teresópolis': '/Teresópolis cinco trilhas para fazer no Parque Nacional da Serra dos Órgãos 1.jpg'
}

const eventosPadrao = [
  {
    nome: 'Caminhada Ecológica Guiada',
    descricao: 'Trilha guiada com foco em educação ambiental e observação da fauna local.',
    data: '2025-07-15',
    local: 'Parque Nacional da Serra dos Órgãos',
    horario: '08:00 - 12:00',
    disponibilidade: 'Disponível'
  },
  {
    nome: 'Festival de Montanhismo',
    descricao: 'Evento anual com escaladas, palestras e atividades ao ar livre.',
    data: '2025-08-22',
    local: 'Parque Estadual dos Três Picos',
    horario: '07:00 - 18:00',
    disponibilidade: 'Disponível'
  },
  {
    nome: 'Dia da Biodiversidade',
    descricao: 'Atividades educativas sobre a fauna e flora da Mata Atlântica.',
    data: '2025-09-05',
    local: 'Parque Natural Municipal Montanhas de Teresópolis',
    horario: '09:00 - 16:00',
    disponibilidade: 'Disponível'
  }
]

const novidadesPadrao = [
  {
    titulo: 'Reabertura da Trilha Suspensa',
    conteudo: 'A Trilha Suspensa do Parque Nacional da Serra dos Órgãos foi reaberta após manutenção.',
    data: '2025-06-01',
    parque: 'Parque Nacional da Serra dos Órgãos'
  }
]

const horariosPadrao = [
  { parque: 'Parque Nacional da Serra dos Órgãos', horario: '08:00 - 17:00', status: 'Aberto' },
  { parque: 'Parque Estadual dos Três Picos', horario: '07:00 - 17:00', status: 'Aberto' },
  { parque: 'Parque Natural Municipal Montanhas de Teresópolis', horario: '08:00 - 16:00', status: 'Aberto' }
]

const trilhasAdminPadrao = [
  {
    nome: 'Travessia Petrópolis-Teresópolis',
    parque: 'Parque Nacional da Serra dos Órgãos',
    dificuldade: 'Difícil',
    distancia: '30 km',
    duracao: '3 dias',
    descricao: 'Uma das trilhas mais famosas do Brasil, cruzando a Serra dos Órgãos.',
    imagem: '/Featured-No-Text-Petropolis-x-Teresopolis-Traverse.jpg'
  },
  {
    nome: 'Trilha do Dedo de Deus',
    parque: 'Parque Nacional da Serra dos Órgãos',
    dificuldade: 'Moderada',
    distancia: '4 km',
    duracao: '3 horas',
    descricao: 'Trilha até a base do icônico pico rochoso.',
    imagem: '/dedoDeus.jpg'
  },
  {
    nome: 'Trilha Suspensa',
    parque: 'Parque Nacional da Serra dos Órgãos',
    dificuldade: 'Fácil',
    distancia: '1,3 km',
    duracao: '40 min',
    descricao: 'Caminho acessível com passarelas elevadas na mata.',
    imagem: '/trilha-suspensa-Parque-Nacional-da-Serra-dos-Orgaos.webp'
  },
  {
    nome: 'Trilha do Pico Maior',
    parque: 'Parque Estadual dos Três Picos',
    dificuldade: 'Difícil',
    distancia: '12 km',
    duracao: '8 horas',
    descricao: 'Acesso ao ponto mais alto da Serra do Mar (2.310m).',
    imagem: '/360_F_445747601_2LmMJEuVuHQ6Ecag6IoPLsdU9IDSJqX4.jpg'
  },
  {
    nome: 'Trilha da Cachoeira do Jequitibá',
    parque: 'Parque Estadual dos Três Picos',
    dificuldade: 'Fácil',
    distancia: '2 km',
    duracao: '1 hora',
    descricao: 'Caminhada leve até uma bela cachoeira.',
    imagem: '/Teresópolis cinco trilhas para fazer no Parque Nacional da Serra dos Órgãos 1.jpg'
  },
  {
    nome: 'Trilha das Bromélias',
    parque: 'Parque Natural Municipal Montanhas de Teresópolis',
    dificuldade: 'Fácil',
    distancia: '1,5 km',
    duracao: '45 min',
    descricao: 'Caminhada educativa com placas sobre a flora local.',
    imagem: '/trilha-suspensa-Parque-Nacional-da-Serra-dos-Orgaos.webp'
  },
  {
    nome: 'Trilha do Mirante',
    parque: 'Parque Natural Municipal Montanhas de Teresópolis',
    dificuldade: 'Moderada',
    distancia: '3 km',
    duracao: '2 horas',
    descricao: 'Subida até mirante com vista panorâmica da cidade.',
    imagem: '/Featured-No-Text-Petropolis-x-Teresopolis-Traverse.jpg'
  }
]

export const store = reactive({
  eventos: carregarDoStorage('tv_eventos', eventosPadrao),
  novidades: carregarDoStorage('tv_novidades', novidadesPadrao),
  horarios: carregarDoStorage('tv_horarios', horariosPadrao),
  trilhas: carregarDoStorage('tv_trilhas', trilhasAdminPadrao),
  imagensParques
})

// Salvar automaticamente no localStorage quando os dados mudarem
watch(() => store.eventos, (val) => salvarNoStorage('tv_eventos', val), { deep: true })
watch(() => store.novidades, (val) => salvarNoStorage('tv_novidades', val), { deep: true })
watch(() => store.horarios, (val) => salvarNoStorage('tv_horarios', val), { deep: true })
watch(() => store.trilhas, (val) => salvarNoStorage('tv_trilhas', val), { deep: true })
