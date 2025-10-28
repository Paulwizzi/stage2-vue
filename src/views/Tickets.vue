<template>
  <main class="container">
    <div style="display:flex;justify-content:space-between;align-items:center;margin:16px 0">
      <h2>Tickets</h2>
      <div>
        <button class="btn" @click="openNew">New Ticket</button>
      </div>
    </div>

    <div v-if="showForm" class="card" style="margin-bottom:12px">
      <h3>{{ editing ? 'Edit Ticket' : 'Create Ticket' }}</h3>
      <TicketForm :value="editing ? editing : null" @save="saveTicket" @cancel="cancelForm" />
    </div>

    <div v-if="tickets.length===0" class="card">No tickets yet.</div>

    <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(260px,1fr));">
      <TicketCard v-for="t in tickets" :key="t.id" :ticket="t" @edit="editTicket" @delete="confirmDelete" />
    </div>

    <div v-if="confirming" class="card" style="position:fixed;left:16px;right:16px;bottom:24px;z-index:999">
      <div>Are you sure you want to delete "{{ confirming.title }}"?</div>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" @click="doDelete">Yes, delete</button>
        <button class="btn" @click="confirming=null">Cancel</button>
      </div>
    </div>
  </main>
</template>

<script>
import TicketCard from '../components/TicketCard.vue'
import TicketForm from '../components/TicketForm.vue'
import { pushToast } from '../store'

export default {
  components:{ TicketCard, TicketForm },
  data(){ return { tickets: [], showForm:false, editing:null, confirming:null } },
  created(){ this.loadTickets() },
  methods:{
    loadTickets(){
      try{
        this.tickets = JSON.parse(localStorage.getItem('ticketapp_tickets') || '[]')
      }catch(e){ pushToast('error','Failed to load tickets. Please retry.') }
    },
    openNew(){ this.showForm = true; this.editing = null },
    saveTicket(payload){
      if (this.editing) {
        const idx = this.tickets.findIndex(t=>t.id===this.editing.id)
        if (idx!==-1) this.tickets.splice(idx,1, Object.assign({}, this.editing, payload))
        pushToast('success','Ticket updated')
      } else {
        const ticket = Object.assign({ id: Date.now(), created_at: new Date().toISOString() }, payload)
        this.tickets.unshift(ticket)
        pushToast('success','Ticket created')
      }
      this.persist()
      this.showForm = false
      this.editing = null
    },
    cancelForm(){ this.showForm = false; this.editing = null },
    editTicket(t){ this.editing = Object.assign({}, t); this.showForm = true },
    confirmDelete(t){ this.confirming = t },
    doDelete(){
      if (!this.confirming) return
      this.tickets = this.tickets.filter(x=>x.id!==this.confirming.id)
      pushToast('success','Ticket deleted')
      this.persist()
      this.confirming = null
    },
    persist(){
      try{ localStorage.setItem('ticketapp_tickets', JSON.stringify(this.tickets)) }
      catch(e){ pushToast('error','Failed to save tickets') }
    }
  }
}
</script>
