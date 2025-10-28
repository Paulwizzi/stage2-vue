<template>
  <main class="container">
    <section class="hero card landing-hero">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">PaulTicket</h1>
          <p class="hero-subtitle">
            Simple ticket management — Track issues, prioritize work, and close tickets
            with a tiny, secure app that runs in your browser.
          </p>
          <div class="hero-actions">
            <router-link to="/auth/login" class="btn primary">Login</router-link>
            <router-link to="/auth/signup" class="btn secondary">Get Started</router-link>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<script>
export default {}
</script>

<style scoped>
.landing-hero {
  margin-top: 2rem;
  background: linear-gradient(180deg, #009cff, #62c4ff);
  color: white;
  border-radius: 16px;
  padding: 3rem;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
}

.hero-text {
  max-width: 640px;
}

.hero-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
}

.hero-subtitle {
  font-size: 1.1rem;
  line-height: 1.6;
  color: #f0f8ff;
  margin-bottom: 1.5rem;
}

.hero-actions {
  display: flex;
  justify-content: center;
  gap: 12px;
}

.btn {
  background: white;
  color: #0077cc;
  padding: 0.6rem 1.4rem;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s;
}

.btn.primary {
  background: white;
  color: #0077cc;
}

.btn.primary:hover {
  background: #e0f2ff;
}

.btn.secondary {
  background: #004d99;
  color: white;
}

.btn.secondary:hover {
  background: #003d80;
}
</style>
