<template>
  <div class="card ticket-card">
    <div style="display:flex;justify-content:space-between;align-items:start">
      <div>
        <h4 style="margin:0">{{ ticket.title }}</h4>
        <div style="font-size:13px;color:var(--muted)">{{ ticket.description }}</div>
      </div>
      <div style="text-align:right">
        <div :class="['status', ticket.status]">{{ ticket.status.replace('_',' ') }}</div>
        <div style="margin-top:6px">Priority: {{ ticket.priority || 'N/A' }}</div>
      </div>
    </div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn" @click="$emit('edit', ticket)">Edit</button>
      <button class="btn" @click="$emit('delete', ticket)">Delete</button>
    </div>
  </div>
</template>

<script>
export default { props: { ticket: { type: Object, required: true } } }
</script>
