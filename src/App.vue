<script setup>
import { ref } from 'vue'
import NavBar from './components/NavBar.vue'

const cartCount = ref(0)
const isCartOpen = ref(false)

const handleAddToCart = () => {
  cartCount.value++
}

const toggleCart = () => {
  isCartOpen.value = !isCartOpen.value
}
</script>

<template>
  <div class="app-container">
    <NavBar :cartCount="cartCount" @toggle-cart="toggleCart" />
    
    <main class="content">
      <router-view v-on:add-to-cart="handleAddToCart" />
    </main>

    <footer class="footer">
      <div class="container">
        <p>&copy; 2026 EcoMarket - Productos Sostenibles. Rediseño Vue.js.</p>
      </div>
    </footer>
  </div>
</template>

<style>
:root {
  --primary: #2d6a4f;
  --primary-light: #40916c;
  --secondary: #74c69d;
  --accent: #b7e4c7;
  --dark: #1b4332;
  --light: #f8f9fa;
  --text: #212529;
  --white: #ffffff;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  --shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  color: var(--text);
  background-color: #fdfdfd;
  line-height: 1.5;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.content {
  flex: 1;
  padding-top: 80px; /* Space for fixed navbar */
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer {
  background: var(--dark);
  color: var(--white);
  padding: 2rem 0;
  text-align: center;
  margin-top: 4rem;
}

/* Base Utility Classes */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: var(--transition);
  border: none;
  font-size: 0.9rem;
}

.btn-primary {
  background: var(--primary);
  color: white;
}

.btn-primary:hover {
  background: var(--primary-light);
  transform: translateY(-2px);
  box-shadow: var(--shadow);
}

.glass {
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}
</style>
