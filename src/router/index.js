import { createRouter, createWebHistory } from "vue-router";
import HomeView from "../views/HomeView.vue";
import AnalisisView from "../views/AnalisisView.vue";
import ComponentesView from "../views/ComponentesView.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: "/",
      name: "home",
      component: HomeView,
    },
    {
      path: "/analisis",
      name: "analisis",
      component: AnalisisView,
    },
    {
      path: "/componentes",
      name: "componentes",
      component: ComponentesView,
    },
  ],
});

export default router;
