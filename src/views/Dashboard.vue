<template>
  <main class="container">
    <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0">
      <h2>Dashboard</h2>
    </div>
    <div class="grid grid-3" style="margin-bottom:16px">
      <div class="card">
        <div>Total tickets</div>
        <div style="font-size:20px;font-weight:700">{{ stats.total }}</div>
      </div>
      <div class="card">
        <div>Open tickets</div>
        <div style="font-size:20px;font-weight:700">{{ stats.open }}</div>
      </div>
      <div class="card">
        <div>Resolved (closed)</div>
        <div style="font-size:20px;font-weight:700">{{ stats.closed }}</div>
      </div>
    </div>
    <div class="card">
      <h3>Quick actions</h3>
      <div style="display:flex;gap:12px;margin-top:12px">
        <router-link to="/tickets" class="btn">Manage Tickets</router-link>
      </div>
    </div>
  </main>
</template>

<script>
export default {
  data(){ return { stats: { total:0, open:0, closed:0 } } },
  created(){ this.loadStats() },
  methods:{
    loadStats(){
      try{
        const raw = localStorage.getItem('ticketapp_tickets') || '[]'
        const tickets = JSON.parse(raw)
        this.stats.total = tickets.length
        this.stats.open = tickets.filter(t=>t.status==='open').length
        this.stats.closed = tickets.filter(t=>t.status==='closed').length
      }catch(e){
        this.$router.push('/auth/login')
      }
    }
  }
}
</script>
