// À écrire dans src/stores/utilisateur.js
import { defineStore } from 'pinia';

export const useUtilisateurStore = defineStore('utilisateur', {
  state: () => ({
    // → Pourquoi 'null' ?
    // Au départ, personne n'est connecté
    utilisateur: null,
    token: null,
    estConnecte: false
  }),

  getters: {
    // → Pourquoi deux getters pour le même rôle ?
    // Pour une meilleure lisibilité dans les templates
    estAdmin: (state) => {
      return state.utilisateur?.role === 'admin';
    },
    
    estClient: (state) => {
      return state.utilisateur?.role === 'client';
    },
    
    // → Pourquoi ce getter ?
    // Pour afficher le nom de l'utilisateur partout
    nomComplet: (state) => {
      if (!state.utilisateur) return 'Invité';
      return `${state.utilisateur.prenom} ${state.utilisateur.nom}`;
    }
  },

  actions: {
    // → Pourquoi async ?
    // Parce qu'on va appeler une API pour vérifier les identifiants
    async connexion(email, motDePasse) {
      try {
        // Ici, plus tard on appellera l'API
        // Pour l'instant, on simule une connexion
        if (email === 'test@email.com' && motDePasse === 'password') {
          this.utilisateur = {
            id: 1,
            nom: 'Dupont',
            prenom: 'Alice',
            email: 'test@email.com',
            role: 'client'
          };
          this.token = 'fake-jwt-token';
          this.estConnecte = true;
          
          // → Pourquoi sauvegarder dans localStorage ?
          // Pour que l'utilisateur reste connecté après rafraîchissement
          localStorage.setItem('token', this.token);
          localStorage.setItem('utilisateur', JSON.stringify(this.utilisateur));
          
          return { success: true };
        } else {
          return { success: false, message: 'Email ou mot de passe incorrect' };
        }
      } catch (error) {
        return { success: false, message: 'Erreur de connexion' };
      }
    },
    
    // → Pourquoi cette action vérifie-t-elle le localStorage ?
    // Pour restaurer la session si l'utilisateur revient plus tard
    verifierSession() {
      const token = localStorage.getItem('token');
      const utilisateurStr = localStorage.getItem('utilisateur');
      
      if (token && utilisateurStr) {
        try {
          this.token = token;
          this.utilisateur = JSON.parse(utilisateurStr);
          this.estConnecte = true;
        } catch (e) {
          this.deconnexion();
        }
      }
    },
    
    deconnexion() {
      this.utilisateur = null;
      this.token = null;
      this.estConnecte = false;
      localStorage.removeItem('token');
      localStorage.removeItem('utilisateur');
    }
  }
});