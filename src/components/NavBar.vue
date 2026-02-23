<script setup>
defineProps({
    cartCount: {
        type: Number,
        required: true
    }
})

defineEmits(['toggle-cart'])
</script>

<template>
    <nav class="navbar glass">
        <div class="container nav-content">
            <router-link to="/" class="logo">
                <span class="eco">Eco</span>Market
            </router-link>

            <div class="nav-links">
                <router-link to="/" class="nav-link">Inicio</router-link>
                <router-link to="/analisis" class="nav-link">Análisis</router-link>
                <router-link to="/componentes" class="nav-link">Componentes</router-link>
            </div>

            <div class="nav-actions">
                <button class="cart-btn" @click="$emit('toggle-cart')">
                    <span class="icon">🛒</span>
                    <span class="badge" v-if="cartCount > 0">{{ cartCount }}</span>
                </button>
            </div>
        </div>
    </nav>
</template>

<style scoped>
.navbar {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    height: 80px;
    display: flex;
    align-items: center;
    z-index: 1000;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
}

.nav-content {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
}

.logo {
    font-size: 1.5rem;
    font-weight: 800;
    text-decoration: none;
    color: var(--dark);
}

.logo .eco {
    color: var(--primary);
}

.nav-links {
    display: flex;
    gap: 2rem;
}

.nav-link {
    text-decoration: none;
    color: var(--text);
    font-weight: 500;
    transition: var(--transition);
    position: relative;
}

.nav-link:hover {
    color: var(--primary);
}

.nav-link.router-link-active {
    color: var(--primary);
}

.nav-link.router-link-active::after {
    content: '';
    position: absolute;
    bottom: -5px;
    left: 0;
    width: 100%;
    height: 2px;
    background: var(--primary);
    border-radius: 2px;
}

.cart-btn {
    background: none;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
    position: relative;
    transition: var(--transition);
}

.cart-btn:hover {
    transform: scale(1.1);
}

.badge {
    position: absolute;
    top: -5px;
    right: -10px;
    background: var(--primary);
    color: white;
    font-size: 0.7rem;
    padding: 0.2rem 0.5rem;
    border-radius: 10px;
    font-weight: bold;
}
</style>
