<script setup>
import { ref, shallowRef } from 'vue'
import BaseCard from '../components/BaseCard.vue'

// Componentes para demostración dinámica
const FilterList = {
    template: `<div class="p-2 border rounded">📋 Vista de Lista: Filtros básicos activos.</div>`
}
const FilterGrid = {
    template: `<div class="p-2 border rounded grid-view">🔲 Vista de Cuadrícula: Filtros visuales expandidos.</div>`
}

const currentView = shallowRef(FilterGrid)

const toggleView = () => {
    currentView.value = currentView.value === FilterGrid ? FilterList : FilterGrid
}

const codeSnippet = ref(`
<!-- Ejemplo: ProductCard.vue -->
<template>
  <BaseCard>
    <template #header>
      <span :style="{ background: catColor }">{{ category }}</span>
    </template>

    <h3>{{ name }}</h3>
    <button @click="$emit('add', id)">Comprar</button>
  </BaseCard>
</template>

<script setup>
const props = defineProps(['name', 'catColor', 'category'])
const emit = defineEmits(['add'])

onMounted(() => {
  console.log('Componente listo para el usuario')
})
<\/script>
`)
</script>

<template>
    <div class="componentes-view">
        <div class="container py-4">
            <header class="view-header">
                <h1>Showcase Técnico</h1>
                <p>Exploración de componentes, fragmentos de código y lógica dinámica.</p>
            </header>

            <div class="showcase-grid">
                <!-- Fragmento de Código -->
                <section class="showcase-item">
                    <h3>Fragmento de Código de Referencia</h3>
                    <div class="code-container">
                        <pre><code>{{ codeSnippet }}</code></pre>
                    </div>
                </section>

                <!-- Componente Dinámico -->
                <section class="showcase-item">
                    <h3>Demostración de Componente Dinámico (<code>:is</code>)</h3>
                    <div class="demo-box glass">
                        <p class="mb-2">Estamos alternando el tipo de vista de filtros dinámicamente:</p>
                        <div class="dynamic-container">
                            <component :is="currentView" />
                        </div>
                        <button @click="toggleView" class="btn btn-primary mt-4">
                            Cambiar a Vista de {{ currentView === FilterGrid ? 'Lista' : 'Cuadrícula' }}
                        </button>
                    </div>
                </section>

                <!-- Slots Showcase -->
                <section class="showcase-item full-width">
                    <h3>Uso de Slots en <code>BaseCard.vue</code></h3>
                    <div class="slots-demo">
                        <BaseCard>
                            <template #header>
                                <div class="flex justify-between">
                                    <span class="font-bold">Encabezado Personalizado</span>
                                    <span>🔥</span>
                                </div>
                            </template>
                            <p>Este es el contenido principal pasado a través del slot por defecto.</p>
                            <template #footer>
                                <p class="text-sm italic">Pie de página del slot #footer</p>
                            </template>
                        </BaseCard>

                        <BaseCard>
                            <p>Este BaseCard no usa slots nombrados, solo el contenido por defecto para un diseño
                                minimalista.</p>
                        </BaseCard>
                    </div>
                </section>
            </div>
        </div>
    </div>
</template>

<style scoped>
.py-4 {
    padding: 4rem 0;
}

.view-header {
    text-align: center;
    margin-bottom: 3rem;
}

.view-header h1 {
    color: var(--dark);
    font-size: 2.5rem;
}

.showcase-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
}

.showcase-item h3 {
    margin-bottom: 1.5rem;
    color: var(--primary);
    font-size: 1.1rem;
}

.code-container {
    background: #1e1e1e;
    padding: 1.5rem;
    border-radius: 12px;
    overflow-x: auto;
}

.code-container pre {
    color: #d4d4d4;
    font-family: 'Fira Code', monospace;
    font-size: 0.85rem;
    line-height: 1.6;
}

.demo-box {
    padding: 2rem;
    border-radius: 12px;
    border: 1px dashed var(--primary);
}

.dynamic-container {
    min-height: 60px;
    display: flex;
    align-items: center;
}

.slots-demo {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
}

.showcase-item.full-width {
    grid-column: 1 / -1;
}

.mb-2 {
    margin-bottom: 0.5rem;
}

.mt-4 {
    margin-top: 1rem;
}

.text-sm {
    font-size: 0.8rem;
}

.italic {
    font-style: italic;
}

.font-bold {
    font-weight: bold;
}

.flex {
    display: flex;
}

.justify-between {
    justify-content: space-between;
}

@media (max-width: 768px) {

    .showcase-grid,
    .slots-demo {
        grid-template-columns: 1fr;
    }
}
</style>
