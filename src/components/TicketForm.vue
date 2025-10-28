<template>
  <form @submit.prevent="submit">
    <div class="form-row">
      <div style="flex:1">
        <label>Title (required)
          <input class="input" v-model="form.title" aria-required="true" />
        </label>
        <div v-if="errors.title" class="field-error">{{ errors.title }}</div>
      </div>
      <div style="width:220px">
        <label>Status (required)
          <select class="input" v-model="form.status" aria-required="true">
            <option value="">Select status</option>
            <option value="open">open</option>
            <option value="in_progress">in_progress</option>
            <option value="closed">closed</option>
          </select>
        </label>
        <div v-if="errors.status" class="field-error">{{ errors.status }}</div>
      </div>
    </div>
    <label style="display:block;margin-top:12px">Description
      <textarea rows="3" class="input" v-model="form.description"></textarea>
    </label>
    <div v-if="errors.description" class="field-error">{{ errors.description }}</div>
    <div style="display:flex;gap:8px;margin-top:12px">
      <button class="btn" type="submit">Save</button>
      <button type="button" class="btn" @click="$emit('cancel')">Cancel</button>
    </div>
  </form>
</template>

<script>
export default {
  props: { value: Object },
  emits: ['save','cancel'],
  data(){ return { form: { title:'', status:'', description:'', priority:'' }, errors: {} } },
  created(){ if (this.value) this.form = Object.assign({}, this.value) },
  methods:{
    validate(){
      this.errors = {}
      if (!this.form.title || !this.form.title.trim()) this.errors.title = 'Title is required.'
      if (!['open','in_progress','closed'].includes(this.form.status)) this.errors.status = 'Status must be one of: open, in_progress, closed.'
      if (this.form.description && this.form.description.length>1000) this.errors.description = 'Description too long.'
      return Object.keys(this.errors).length === 0
    },
    submit(){
      if (!this.validate()) return
      this.$emit('save', Object.assign({}, this.form))
    }
  }
}
</script>
