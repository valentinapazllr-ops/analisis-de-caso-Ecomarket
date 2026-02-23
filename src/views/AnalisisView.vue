<template>
    <div class="analisis-view">
        <div class="container py-4">
            <header class="report-header">
                <h1>EcoMarket: Análisis de Caso - Informe Técnico</h1>
                <p class="subtitle">Reestructuración de Interfaz y Componentización en Vue.js</p>
            </header>

            <div class="report-grid">
                <!-- 1. Identificación de componentes -->
                <section class="report-section">
                    <h2>1. Identificación de Componentes Reutilizables</h2>
                    <div class="content-box">
                        <ul>
                            <li>
                                <strong>NavBar/Header:</strong> Presente en todas las páginas. Justificación: Centraliza
                                la navegación y el estado global (como el carrito), evitando duplicidad de HTML en cada
                                vista.
                            </li>
                            <li>
                                <strong>ProductCard:</strong> Representación visual de un producto. Justificación:
                                Permite encapsular la lógica de visualización, badges de oferta y eventos de compra en
                                un solo lugar, adaptable a cualquier grilla.
                            </li>
                            <li>
                                <strong>BaseCard:</strong> Contenedor genérico para contenido variado. Justificación:
                                Provee un diseño consistente (sombras, bordes, pads) mediante slots, reduciendo la
                                repetición de estilos CSS básicos.
                            </li>
                        </ul>
                    </div>
                </section>

                <!-- 2. Jerarquía de Componentes -->
                <section class="report-section">
                    <h2>2. Diseño de la Jerarquía</h2>
                    <div class="content-box">
                        <div class="diagram">
                            <pre>
App.vue (Root)
├── NavBar (Hijo) - Prop: cartCount | Emit: toggle-cart
└── HomeView (Vista/Padre)
    └── ProductCard (Hijo) - Prop: product | Emit: add-to-cart
        └── BaseCard (Hijo - Slot)
              </pre>
                        </div>
                        <p><strong>Props/Eventos:</strong> El padre (HomeView) gestiona la lista de productos y la pasa
                            a cada hijo (ProductCard) vía props. El hijo comunica acciones al padre mediante eventos
                            (`add-to-cart`).</p>
                    </div>
                </section>

                <!-- 3. Slots y Componentes Dinámicos -->
                <section class="report-section">
                    <h2>3. Slots y Dinamismo</h2>
                    <div class="content-box">
                        <p><strong>Slots:</strong> Usamos <code>BaseCard</code> con slots nombrados
                            (<code>header</code>, <code>footer</code>). Esto permite que el mismo componente de tarjeta
                            se use para productos, testimonios o categorías, cambiando solo el contenido interior.</p>
                        <p><strong>Componentes Dinámicos:</strong> En una tienda, sería útil para el Panel de Filtros.
                            Podríamos usar <code>:is</code> para alternar entre una vista de
                            <code>FiltroExpandido</code> o <code>FiltroCompacto</code> según el tamaño de la pantalla o
                            preferencia del usuario.</p>
                    </div>
                </section>

                <!-- 4. Ciclo de Vida -->
                <section class="report-section">
                    <h2>4. Aplicación del Ciclo de Vida</h2>
                    <div class="content-box">
                        <ul>
                            <li>
                                <strong>onMounted:</strong> Ideal para llamadas a API o suscripciones. En EcoMarket, se
                                usa para cargar la lista de productos inicial desde el servidor.
                            </li>
                            <li>
                                <strong>onUnmounted:</strong> Esencial para limpieza. Se usa para remover listeners de
                                eventos globales o detener timers, evitando fugas de memoria (memory leaks).
                            </li>
                        </ul>
                    </div>
                </section>

                <!-- 5. Buenas Prácticas de Estilo -->
                <section class="report-section">
                    <h2>5. Estilos y Binding</h2>
                    <div class="content-box">
                        <ul>
                            <li><strong>Class Binding:</strong> Para estados lógicos como
                                <code>:class="{ 'disabled': stock === 0 }"</code>.</li>
                            <li><strong>Style Binding:</strong> Para variaciones visuales dinámicas, como el color de
                                fondo de las categorías <code>:style="{ background: catColor }"</code>.</li>
                            <li><strong>Scoped CSS:</strong> Garantiza que los estilos de un componente no afecten a
                                otros, facilitando el mantenimiento y evitando colisiones de selectores.</li>
                        </ul>
                    </div>
                </section>

                <!-- 6. Reflexión Final -->
                <section class="report-section full-width">
                    <h2>6. Reflexión Final</h2>
                    <div class="content-box highlight">
                        <p>La componentización transforma una interfaz monolítica y rígida en un sistema vivo de bloques
                            LEGO. Esto permite que el equipo de EcoMarket desarrolle nuevas secciones mucho más rápido,
                            reutilizando lo ya existente y asegurando que un cambio en la marca (ej. un nuevo color
                            primario) se refleje en toda la app instantáneamente al editar solo los componentes base.
                        </p>
                        <p>Además, mejora la colaboración: un desarrollador puede trabajar en el <code>CartWidget</code>
                            mientras otro optimiza la <code>ProductCard</code>, sin riesgo de sobrescribir el trabajo
                            del otro gracias al encapsulamiento y a las interfaces claras definidas por props y eventos.
                        </p>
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

.report-header {
    text-align: center;
    margin-bottom: 4rem;
}

.report-header h1 {
    font-size: 2.5rem;
    color: var(--dark);
    margin-bottom: 0.5rem;
}

.subtitle {
    color: var(--primary);
    font-weight: 600;
    font-size: 1.2rem;
}

.report-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
}

.report-section {
    display: flex;
    flex-direction: column;
}

.report-section.full-width {
    grid-column: 1 / -1;
}

.report-section h2 {
    font-size: 1.25rem;
    color: var(--primary);
    margin-bottom: 1rem;
    padding-left: 0.5rem;
    border-left: 4px solid var(--primary);
}

.content-box {
    background: white;
    padding: 1.5rem;
    border-radius: 12px;
    box-shadow: var(--shadow);
    flex: 1;
}

.content-box ul {
    padding-left: 1.2rem;
}

.content-box li {
    margin-bottom: 1rem;
}

.diagram pre {
    background: #f1f3f5;
    padding: 1rem;
    border-radius: 8px;
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    margin-bottom: 1rem;
}

.highlight {
    background: var(--light);
    border: 1px solid var(--accent);
}

.highlight p {
    margin-bottom: 1rem;
}

@media (max-width: 768px) {
    .report-grid {
        grid-template-columns: 1fr;
    }
}
</style>
