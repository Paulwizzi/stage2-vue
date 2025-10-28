<template>
  <main class="container">
    <div class="card" style="max-width:640px;margin:24px auto">
      <h2>Sign up</h2>
      <form @submit.prevent="submit">
        <label>
          Email
          <input v-model="email" class="input" type="email" required />
        </label>
        <label>
          Password
          <input v-model="password" class="input" type="password" required />
        </label>
        <label>
          Confirm Password
          <input v-model="confirm" class="input" type="password" required />
        </label>
        <div style="margin-top:12px;display:flex;gap:8px">
          <button class="btn" type="submit">Create account</button>
          <router-link to="/auth/login" class="btn">Back to login</router-link>
        </div>
        <div v-if="error" class="field-error">{{ error }}</div>
      </form>
    </div>
  </main>
</template>

<script>
import { pushToast } from '../store'
export default {
  data(){ return { email:'', password:'', confirm:'', error:'' } },
  methods:{
    submit(){
      this.error = ''
      if (!this.email || !this.password || !this.confirm) { this.error = 'All fields required'; return }
      if (this.password !== this.confirm) { this.error = 'Passwords do not match'; return }
      const token = 'token_' + Date.now()
      localStorage.setItem('ticketapp_session', token)
      localStorage.setItem('ticketapp_user', JSON.stringify({ email: this.email, password: this.password }))
      pushToast('success','Account created — logged in')
      this.$router.push('/dashboard')
    }
  }
}
</script>
