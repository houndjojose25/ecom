import { defineStore } from 'pinia';

export const useCommandesStore = defineStore('commandes', {
  state: () => ({
    commandes: []
  }),

  getters: {
    totalCommandes: (state) => state.commandes.length,
    commandesTriees: (state) => {
      return [...state.commandes].sort((a, b) => {
        return new Date(b.date) - new Date(a.date);
      });
    }
  },

  actions: {
    // Charger les commandes depuis localStorage
    chargerCommandes() {
      const saved = localStorage.getItem('commandes');
      if (saved) {
        try {
          this.commandes = JSON.parse(saved);
        } catch (e) {
          this.commandes = [];
        }
      }
    },

    // Ajouter une commande
    ajouterCommande(commande) {
      const nouvelleCommande = {
        id: 'CMD-' + Date.now().toString().slice(-8),
        date: new Date().toISOString(),
        articles: commande.articles,
        total: commande.total,
        nombreArticles: commande.nombreArticles,
        status: 'En cours de traitement'
      };
      
      this.commandes.push(nouvelleCommande);
      this.sauvegarder();
      return nouvelleCommande;
    },

    // Sauvegarder dans localStorage
    sauvegarder() {
      localStorage.setItem('commandes', JSON.stringify(this.commandes));
    },

    // Vider l'historique
    viderHistorique() {
      this.commandes = [];
      this.sauvegarder();
    },

    // Supprimer une commande
    supprimerCommande(id) {
      this.commandes = this.commandes.filter(c => c.id !== id);
      this.sauvegarder();
    }
  }
});