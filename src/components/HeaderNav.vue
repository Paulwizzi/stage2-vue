<template>
  <header class="container header" aria-label="Main navigation">
    <div style="display:flex;align-items:center;gap:12px">
      <img src="/src/assets/wave.svg" alt="" style="width:44px;height:44px" aria-hidden="true"/>
      <strong>PaulTicket</strong>
    </div>
    <nav class="nav" aria-label="Site">
      <router-link to="/" class="btn" v-if="$route.path !== '/'">Home</router-link>
      <router-link to="/tickets" class="btn" v-if="isAuthenticated">Tickets</router-link>
      <router-link to="/dashboard" class="btn" v-if="isAuthenticated">Dashboard</router-link>
      <div v-if="!isAuthenticated">
        <router-link to="/auth/login" class="btn">Login</router-link>
      </div>
      <div v-else>
        <button class="btn" @click="logout">Logout</button>
      </div>
    </nav>
  </header>
</template>

<script>
export default {
  computed: {
    isAuthenticated() { return !!localStorage.getItem('ticketapp_session') }
  },
  methods: {
    logout(){
      localStorage.removeItem('ticketapp_session')
      this.$router.push('/')
      this.$root?.$emit?.('toast', { type: 'success', message: 'Logged out — session cleared.' })
    }
  }
}
</script>
