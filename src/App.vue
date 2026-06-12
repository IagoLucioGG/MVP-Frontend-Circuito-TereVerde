<template>
  <div id="app">
    <nav class="navbar">
      <div class="navbar-brand">
        <router-link to="/">
          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Bras%C3%A3o_de_Teres%C3%B3polis.svg/150px-Bras%C3%A3o_de_Teres%C3%B3polis.svg.png" alt="Brasão de Teresópolis">
          Circuito Terê Verde
        </router-link>
      </div>
      <div class="navbar-links">
        <router-link to="/">Home</router-link>
        <router-link to="/trilhas">Trilhas e Parques</router-link>
        <router-link to="/admin">Painel Admin</router-link>
      </div>
    </nav>
    <main>
      <router-view />
    </main>
    <footer class="footer">
      <p>🌿 © 2025 Circuito Terê Verde — Teresópolis, RJ. Projeto acadêmico.</p>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'App'
}
</script>
