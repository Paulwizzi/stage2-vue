<template>
  <div>
    <div class="container">
      <HeaderNav />
    </div>
    <router-view />
    <div class="container">
      <FooterBar />
    </div>
    <ToastContainer />
  </div>
</template>

<script>
import HeaderNav from './components/HeaderNav.vue'
import FooterBar from './components/FooterBar.vue'
import ToastContainer from './components/ToastContainer.vue'

export default { components: { HeaderNav, FooterBar, ToastContainer } }
</script>
