<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import ProductCard from '../components/ProductCard.vue'

const products = ref([])
const loading = ref(true)
const feedbackMessage = ref('')

// Lifecycle Hook: onMounted - Used for data fetching
onMounted(() => {
    console.log('HomeView montado. Iniciando carga de productos...')

    // Simulación de llamada a API
    setTimeout(() => {
        products.value = [
            { id: 1, name: 'Jabón de Bambú', price: 12500, category: 'Higiene', color: '#40916c', emoji: '🧼', eco: true, stock: 10 },
            { id: 2, name: 'Cepillo de Madera', price: 5900, category: 'Higiene', color: '#74c69d', emoji: '🪥', eco: true, stock: 5 },
            { id: 3, name: 'Bolsas de Tela', price: 8000, category: 'Hogar', color: '#b7e4c7', emoji: '🛍️', eco: true, stock: 10 },
            { id: 4, name: 'Termo Acero', price: 25000, category: 'Hogar', color: '#1b4332', emoji: '🥤', eco: false, stock: 0 },
            { id: 5, name: 'Shampoo Sólido', price: 15000, category: 'Higiene', color: '#40916c', emoji: '🧴', eco: true, stock: 8 },
            { id: 6, name: 'Cubiertos Bamboo', price: 10000, category: 'Hogar', color: '#74c69d', emoji: '🍴', eco: true, stock: 12 }
        ]
        loading.value = false
        console.log('Productos cargados exitosamente.')
    }, 1500)

    // Escuchar teclado para atajos (Ejemplo de limpieza en onUnmounted)
    window.addEventListener('keydown', handleGlobalKey)
})

// Lifecycle Hook: onUnmounted - Used for cleanup
onUnmounted(() => {
    console.log('HomeView desmontado. Limpiando listeners...')
    window.removeEventListener('keydown', handleGlobalKey)
})

const handleGlobalKey = (e) => {
    if (e.key === 'h') {
        alert('EcoMarket - Ayuda: Usa el botón para agregar productos al carrito.')
    }
}

const emit = defineEmits(['add-to-cart'])

const handleAddToCart = (product) => {
    emit('add-to-cart', product)
    feedbackMessage.value = `${product.name} agregado al carrito!`
    setTimeout(() => feedbackMessage.value = '', 3000)
}
</script>

<template>
    <div class="home-view">
        <section class="hero">
            <div class="container hero-content">
                <h1>Sostenibilidad en cada Compra</h1>
                <p>Descubre productos que cuidan de ti y del planeta.</p>
                <div class="badge-row">
                    <span class="badge">100% Orgánico</span>
                    <span class="badge">Zero Waste</span>
                    <span class="badge">Eco Friendly</span>
                </div>
            </div>
        </section>

        <div class="container">
            <div v-if="feedbackMessage" class="alert success">{{ feedbackMessage }}</div>

            <div v-if="loading" class="loading-state">
                <div class="spinner"></div>
                <p>Cultivando mejores opciones para ti...</p>
            </div>

            <div v-else class="product-grid">
                <div v-for="product in products" :key="product.id">
                    <ProductCard :product="product" @add-to-cart="handleAddToCart" />
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped>
.hero {
    background: linear-gradient(135deg, rgba(45, 106, 79, 0.95), rgba(27, 67, 50, 0.95)),
        url('https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&q=80&w=1200');
    background-size: cover;
    background-position: center;
    background-attachment: fixed;
    color: white;
    padding: 8rem 0;
    text-align: center;
    margin-bottom: 4rem;
    position: relative;
    overflow: hidden;
}

.hero::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 100px;
    background: linear-gradient(to top, #ffffff, transparent);
    z-index: 1;
}

.hero h1 {
    font-size: 4rem;
    font-weight: 900;
    margin-bottom: 1.5rem;
    letter-spacing: -2px;
    line-height: 1;
    text-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.hero p {
    font-size: 1.5rem;
    opacity: 0.95;
    max-width: 700px;
    margin: 0 auto 2.5rem;
    font-weight: 300;
}

.badge-row {
    display: flex;
    justify-content: center;
    gap: 1.5rem;
    flex-wrap: wrap;
}

.badge {
    background: rgba(255, 255, 255, 0.15);
    padding: 0.6rem 1.2rem;
    border-radius: 50px;
    font-size: 0.9rem;
    font-weight: 700;
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.badge:hover {
    background: rgba(255, 255, 255, 0.25);
    transform: translateY(-3px);
}

.product-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 3rem;
    margin-top: 2rem;
    padding-bottom: 5rem;
}

.loading-state {
    text-align: center;
    padding: 4rem 0;
}

.spinner {
    width: 50px;
    height: 50px;
    border: 5px solid var(--accent);
    border-top: 5px solid var(--primary);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 1.5rem;
}

.alert {
    padding: 1rem;
    border-radius: 8px;
    margin-bottom: 1rem;
    text-align: center;
    font-weight: 600;
    animation: slideDown 0.3s ease-out;
}

.success {
    background: var(--accent);
    color: var(--dark);
}

@keyframes spin {
    0% {
        transform: rotate(0deg);
    }

    100% {
        transform: rotate(360deg);
    }
}

@keyframes slideDown {
    from {
        transform: translateY(-20px);
        opacity: 0;
    }

    to {
        transform: translateY(0);
        opacity: 1;
    }
}
</style>
