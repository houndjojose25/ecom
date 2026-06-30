import { createRouter, createWebHistory } from 'vue-router';
import Accueil from '../views/Accueil.vue';
import Produits from '../views/Produits.vue';
import Panier from '../views/Panier.vue';
import Connexion from '../views/Connexion.vue';
import Inscription from '../views/Inscription.vue';
import APropos from '../views/APropos.vue';
import Contact from '../views/Contact.vue';
import Confirmation from '../views/Confirmation.vue';
import Historique from '../views/Historique.vue';

const routes = [
  { path: '/', name: 'Accueil', component: Accueil },
  { path: '/produits', name: 'Produits', component: Produits },
  { path: '/panier', name: 'Panier', component: Panier },
  { path: '/connexion', name: 'Connexion', component: Connexion },
  { path: '/inscription', name: 'Inscription', component: Inscription },
  { path: '/a-propos', name: 'APropos', component: APropos },
  { path: '/contact', name: 'Contact', component: Contact },
  { path: '/confirmation', name: 'Confirmation', component: Confirmation },
  { path: '/historique', name: 'Historique', component: Historique },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: { template: '<h1 style="padding:50px;text-align:center;">404 - Page non trouvée</h1>' } }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;