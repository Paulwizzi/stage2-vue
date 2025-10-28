<template>
  <main class="auth-container">
    <section class="auth-card">
      <h2>Login</h2>

      <form @submit.prevent="handleLogin">
        <div class="form-group">
          <label for="email">Email</label>
          <input
            v-model="email"
            type="email"
            id="email"
            placeholder="Enter your email"
            required
          />
        </div>

        <div class="form-group">
          <label for="password">Password</label>
          <input
            v-model="password"
            type="password"
            id="password"
            placeholder="Enter your password"
            required
          />
        </div>

        <button class="btn primary" type="submit">Login</button>
      </form>
    </section>
  </main>
</template>

<script>
export default {
  data() {
    return {
      email: '',
      password: ''
    }
  },
  methods: {
    handleLogin() {
      if (!this.email || !this.password) {
        alert('Please fill in all fields.')
        return
      }

      const storedUser = JSON.parse(localStorage.getItem('ticketapp_user'))

      if (!storedUser) {
        alert('No user found. Please sign up first.')
        this.$router.push('/auth/signup')
        return
      }

      if (this.email === storedUser.email && this.password === storedUser.password) {
        localStorage.setItem('ticketapp_session', 'valid_token')
        alert('Login successful!')
        this.$router.push('/dashboard')
      } else {
        alert('Invalid email or password.')
      }
    }
  }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: calc(100vh - 200px);
  padding: 2rem 1rem;
  background: #f6f9fc;
}

.auth-card {
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
  padding: 2rem;
  width: 100%;
  max-width: 420px;
  text-align: left;
}

h2 {
  margin-bottom: 1.5rem;
  font-size: 1.5rem;
  font-weight: 700;
  color: #222;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: 600;
  color: #333;
}

input {
  width: 100%;
  padding: 0.7rem;
  border: 1px solid #ccc;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s ease;
}

input:focus {
  border-color: #009cff;
}

.btn {
  display: inline-block;
  padding: 0.6rem 1.4rem;
  border-radius: 8px;
  font-weight: 600;
  text-decoration: none;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}

.btn.primary {
  background: #00a3ff;
  color: white;
}

.btn.primary:hover {
  background: #008ee0;
}

@media (max-width: 480px) {
  .auth-card {
    padding: 1.5rem;
  }
}
</style>
