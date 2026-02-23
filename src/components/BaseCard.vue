<template>
    <div class="base-card">
        <div v-if="$slots.header" class="card-header">
            <slot name="header"></slot>
        </div>

        <div class="card-body">
            <slot></slot>
        </div>

        <div v-if="$slots.footer" class="card-footer">
            <slot name="footer"></slot>
        </div>
    </div>
</template>

<style scoped>
.base-card {
    background: var(--white);
    border-radius: 12px;
    overflow: hidden;
    box-shadow: var(--shadow);
    transition: var(--transition);
    height: 100%;
    display: flex;
    flex-direction: column;
}

.base-card:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-lg);
}

.card-header {
    padding: 1rem;
    border-bottom: 1px solid rgba(0, 0, 0, 0.05);
}

.card-body {
    padding: 1.5rem;
    flex: 1;
}

.card-footer {
    padding: 1rem;
    border-top: 1px solid rgba(0, 0, 0, 0.05);
    background: #fdfdfd;
}
</style>
