<script setup>
import BaseCard from './BaseCard.vue'

const props = defineProps({
    product: {
        type: Object,
        required: true,
        validator: (p) => {
            return p.name && p.price !== undefined && p.category
        }
    }
})

const emit = defineEmits(['add-to-cart'])

const addToCart = () => {
    emit('add-to-cart', props.product)
}
</script>

<template>
    <BaseCard>
        <template #header>
            <div class="product-header">
                <span class="category-badge" :style="{ backgroundColor: product.color || '#2d6a4f' }">
                    {{ product.category }}
                </span>
                <span v-if="product.eco" class="eco-tag">
                    <span class="leaf-icon">🍃</span>
                    <span class="eco-text">Eco Friendly</span>
                </span>
            </div>
        </template>

        <div class="product-content">
            <div class="image-wrapper"
                :style="{ background: `linear-gradient(135deg, ${product.color || '#2d6a4f'}22, #ffffff)` }">
                <div class="glass-orb">
                    <span class="emoji-icon">{{ product.emoji }}</span>
                </div>
            </div>
            <h3 class="product-title">{{ product.name }}</h3>
            <p class="product-price">
                {{ new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(product.price) }}
            </p>
        </div>

        <template #footer>
            <button class="btn btn-primary w-full" :class="{ 'btn-disabled': product.stock === 0 }" @click="addToCart"
                :disabled="product.stock === 0">
                {{ product.stock > 0 ? 'Agregar al Carrito' : 'Agotado' }}
            </button>
        </template>
    </BaseCard>
</template>

<style scoped>
.product-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 0.5rem;
}

.category-badge {
    padding: 0.35rem 0.85rem;
    border-radius: 50px;
    font-size: 0.7rem;
    color: white;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
}

.eco-tag {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    background: rgba(45, 106, 79, 0.1);
    padding: 0.2rem 0.6rem;
    border-radius: 50px;
}

.leaf-icon {
    font-size: 0.9rem;
}

.eco-text {
    font-size: 0.7rem;
    color: var(--primary);
    font-weight: 700;
}

.product-content {
    text-align: center;
    padding: 1rem 0;
}

.image-wrapper {
    width: 100%;
    height: 160px;
    border-radius: 16px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 1.5rem;
    position: relative;
    overflow: hidden;
    transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.image-wrapper::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: radial-gradient(circle at 50% 120%, rgba(255, 255, 255, 0.5), transparent);
}

.glass-orb {
    width: 90px;
    height: 90px;
    background: rgba(255, 255, 255, 0.4);
    backdrop-filter: blur(8px);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.5);
    z-index: 1;
}

.emoji-icon {
    font-size: 3.5rem;
    filter: drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1));
}

.product-title {
    font-size: 1.25rem;
    font-weight: 700;
    margin-bottom: 0.4rem;
    color: #1b4332;
}

.product-price {
    font-size: 1.5rem;
    font-weight: 800;
    color: #2d6a4f;
    letter-spacing: -0.5px;
}

.w-full {
    width: 100%;
}

.btn {
    padding: 0.8rem 1.5rem;
    border-radius: 12px;
    font-weight: 700;
    transition: all 0.3s ease;
    border: none;
    cursor: pointer;
}

.btn-primary {
    background: #2d6a4f;
    color: white;
    box-shadow: 0 4px 15px rgba(45, 106, 79, 0.3);
}

.btn-primary:hover:not(:disabled) {
    background: #1b4332;
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(27, 67, 50, 0.4);
}

.btn-disabled {
    background-color: #e9ecef;
    color: #adb5bd;
    cursor: not-allowed;
    box-shadow: none !important;
}

.btn-disabled:hover {
    transform: none !important;
}

@media (max-width: 768px) {
    .image-wrapper {
        height: 140px;
    }
    .emoji-icon {
        font-size: 2.8rem;
    }
}
</style>
