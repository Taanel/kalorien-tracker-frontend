<script setup lang="ts">
import { onMounted, ref } from 'vue'
import type { Gericht } from '@/types/gericht'
import GerichtFormular from './GerichtFormular.vue'

const gerichte = ref<Gericht[]>([])
const laedt = ref(true)
const fehler = ref('')

async function ladeGerichte() {
  const baseUrl = import.meta.env.VITE_BACKEND_BASE_URL
  laedt.value = true
  fehler.value = ''
  try {
    const response = await fetch(`${baseUrl}/gerichte`)
    // fetch wirft bei 404/500 keinen Fehler, darum selbst prüfen
    if (!response.ok) {
      throw new Error(`Server antwortet mit Status ${response.status}`)
    }
    gerichte.value = await response.json()
  } catch (error) {
    console.error('Fehler beim Laden der Gerichte:', error)
    fehler.value = 'Gerichte konnten nicht geladen werden.'
  } finally {
    laedt.value = false
  }
}

onMounted(ladeGerichte)
</script>

<template>
  <!-- Hat das Formular ein Gericht gespeichert, die Liste neu aus der Datenbank laden -->
  <GerichtFormular @gespeichert="ladeGerichte" />

  <h2>Meine Gerichte</h2>
  <!-- Render (kostenlos) schläft nach einer Pause, die erste Anfrage dauert dann bis ca. 1 Minute -->
  <p v-if="laedt">Gerichte werden geladen … (beim ersten Aufruf bis zu 1 Minute)</p>
  <p v-else-if="fehler">{{ fehler }}</p>
  <p v-else-if="gerichte.length === 0">Noch keine Gerichte gespeichert.</p>
  <ul v-else>
    <!-- :key ist jetzt die eindeutige id aus der Datenbank -->
    <li v-for="gericht in gerichte" :key="gericht.id">
      {{ gericht.name }} - {{ gericht.kcal }} Kalorien
    </li>
  </ul>
</template>

<style scoped>
/* Sehr lange Namen umbrechen, damit nichts über den Bildschirmrand hinausläuft (z. B. am Handy) */
li {
  overflow-wrap: anywhere;
}
</style>
