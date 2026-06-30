// À écrire dans src/stores/produits.js
import { defineStore } from 'pinia';

export const useProduitsStore = defineStore('produits', {
  state: () => ({
    // → Pourquoi un tableau vide ?
    // Parce qu'au départ, aucun produit n'est chargé
    produits: [],
    chargement: false,
    erreur: null
  }),

  getters: {
    // → Pourquoi un getter ?
    // Pour compter automatiquement le nombre de produits
    // Et le mettre à jour si la liste change
    nombreProduits: (state) => state.produits.length,
    
    // → Pourquoi un getter avec paramètre ?
    // Pour récupérer un seul produit par son ID
    // Utile dans la page de détail
    getProduitParId: (state) => (id) => {
      return state.produits.find(p => p.id === id);
    }
  },

  actions: {
    // → Pourquoi une action async ?
    // Parce qu'on va appeler une API (Module 10)
    async chargerProduits() {
      this.chargement = true;
      this.erreur = null;
      
      try {
        // Ici on va utiliser fetch ou axios
        // Pour l'instant, on met des données fictives
        // (on remplacera plus tard par l'API)
        this.produits = [
          { id: 1, nom: 'iPhone 15', prix: 800, description: 'Le dernier iPhone', image: '📱' },
          { id: 2, nom: 'MacBook Pro', prix: 1500, description: 'Puissant ordinateur', image: '💻' },
          { id: 3, nom: 'AirPods Pro', prix: 250, description: 'Écouteurs sans fil', image: '🎧' },
          { id: 4, nom: 'Apple Watch', prix: 400, description: 'Montre connectée', image: '⌚' },
          { id: 5, nom: 'iPad Pro', prix: 900, description: 'Tablette professionnelle', image: '📋' }
        ];
      } catch (error) {
        this.erreur = 'Impossible de charger les produits';
        console.error('Erreur:', error);
      } finally {
        this.chargement = false;
      }
    }
  }
});