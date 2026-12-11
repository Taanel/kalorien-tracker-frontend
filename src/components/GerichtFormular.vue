<script setup lang="ts">
import { ref } from 'vue'
import type { NeuesGericht } from '@/types/gericht'

// Meldet der Eltern-Komponente (GerichtListe), dass ein Gericht gespeichert wurde
const emit = defineEmits<{ gespeichert: [] }>()

// v-model verbindet diese Variablen mit den Eingabefeldern
const name = ref('')
const kcal = ref<number | null>(null)
const fehler = ref('')
const speichert = ref(false)

async function speichern() {
  fehler.value = ''
  // Einfache Prüfung schon im Browser (das Backend prüft zusätzlich mit @Valid)
  if (name.value.trim() === '' || kcal.value === null || kcal.value <= 0) {
    fehler.value = 'Bitte einen Namen und Kalorien größer als 0 eingeben.'
    return
  }

  const neuesGericht: NeuesGericht = { name: name.value.trim(), kcal: kcal.value }
  const baseUrl = import.meta.env.VITE_BACKEND_BASE_URL
  speichert.value = true
  try {
    // POST: das neue Gericht als JSON ans Backend schicken
    const response = await fetch(`${baseUrl}/gerichte`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(neuesGericht),
    })
    if (!response.ok) {
      throw new Error(`Server antwortet mit Status ${response.status}`)
    }
    // Gespeichert (Status 201): der Liste Bescheid sagen
    emit('gespeichert')
    // Formular leeren
    name.value = ''
    kcal.value = null
  } catch (error) {
    console.error('Fehler beim Speichern:', error)
    fehler.value = 'Speichern hat nicht geklappt. Bitte gleich nochmal versuchen.'
  } finally {
    speichert.value = false
  }
}
</script>

<template>
  <!-- @submit.prevent: Seite nicht neu laden, stattdessen speichern() aufrufen -->
  <form @submit.prevent="speichern">
    <h2>Neues Gericht</h2>
    <label>
      Name
      <input v-model="name" type="text" maxlength="100" placeholder="z. B. Phở Bò" />
    </label>
    <label>
      Kalorien
      <input v-model.number="kcal" type="number" min="1" placeholder="z. B. 450" />
    </label>
    <button type="submit" :disabled="speichert">
      {{ speichert ? 'Speichert …' : 'Speichern' }}
    </button>
    <p v-if="fehler" class="fehler">{{ fehler }}</p>
  </form>
</template>

<style scoped>
form {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  align-items: flex-end;
  margin-bottom: 2rem;
}
h2 {
  width: 100%;
}
label {
  display: flex;
  flex-direction: column;
}
.fehler {
  width: 100%;
  color: #c0392b;
}
</style>
