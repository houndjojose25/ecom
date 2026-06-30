// À écrire dans src/stores/panier.js
import { defineStore } from 'pinia';

export const usePanierStore = defineStore('panier', {
  state: () => ({
    // → Pourquoi ce tableau contient des objets avec 'quantite' ?
    // Un article peut être ajouté plusieurs fois
    // On doit savoir combien de fois le même produit est ajouté
    articles: []
  }),

  getters: {
    // → Pourquoi plusieurs getters ?
    // Chaque calcul a une utilité différente
    
    // Nombre total d'articles (attention : on additionne les quantités)
    nombreArticles: (state) => {
      return state.articles.reduce((total, article) => {
        return total + article.quantite;
      }, 0);
    },
    
    // Prix total du panier
    total: (state) => {
      return state.articles.reduce((total, article) => {
        return total + (article.prix * article.quantite);
      }, 0);
    },
    
    // → Pourquoi un getter qui utilise un autre getter ?
    // Pour avoir un format d'affichage propre
    panierFormate: (state) => {
      return state.articles.map(article => ({
        ...article,
        totalLigne: article.prix * article.quantite
      }));
    },
    
    // Vérifier si un produit est déjà dans le panier
    estDansPanier: (state) => (produitId) => {
      return state.articles.some(a => a.id === produitId);
    },
    
    // Quantité d'un produit dans le panier
    quantiteProduit: (state) => (produitId) => {
      const article = state.articles.find(a => a.id === produitId);
      return article ? article.quantite : 0;
    }
  },

  actions: {
    // → Pourquoi cette action doit-elle chercher si le produit existe déjà ?
    // Si le produit est déjà dans le panier, on augmente juste la quantité
    // Sinon, on l'ajoute avec une quantité de 1
    ajouterProduit(produit) {
      const existant = this.articles.find(a => a.id === produit.id);
      
      if (existant) {
        existant.quantite += 1;
      } else {
        this.articles.push({
          ...produit,  // On copie toutes les propriétés du produit
          quantite: 1  // On ajoute la quantité
        });
      }
    },
    
    // → Pourquoi cette action a-t-elle deux paramètres ?
    // Soit on supprime complètement, soit on diminue juste la quantité
    supprimerProduit(produitId, toutSupprimer = false) {
      const index = this.articles.findIndex(a => a.id === produitId);
      
      if (index !== -1) {
        if (toutSupprimer || this.articles[index].quantite <= 1) {
          // Supprimer complètement l'article
          this.articles.splice(index, 1);
        } else {
          // Diminuer la quantité de 1
          this.articles[index].quantite--;
        }
      }
    },
    
    // → Pourquoi cette action ?
    // Pour vider le panier après un achat ou une déconnexion
    viderPanier() {
      this.articles = [];
    }
  }
});