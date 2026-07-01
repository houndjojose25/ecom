<template>
  <div class="page-panier">
    <BoutonRetour />
    
    <div class="container">
      <h1>Mon panier</h1>
      <div class="hero-ligne"></div>
      
      <!-- PANIER VIDE -->
      <div v-if="panierStore.articles.length === 0" class="panier-vide">
        <span class="icon">🛒</span>
        <p>Votre panier est vide</p>
        <router-link to="/produits" class="btn">
          Voir les produits
        </router-link>
      </div>
      
      <!-- PANIER AVEC ARTICLES -->
      <div v-else>
        <!-- LISTE DES ARTICLES -->
        <div 
          v-for="article in panierStore.panierFormate" 
          :key="article.id"
          class="article-panier"
        >
          <div class="article-info">
            <span class="image">{{ article.image }}</span>
            <span class="nom">{{ article.nom }}</span>
            <span class="prix">{{ article.prix }} €</span>
          </div>
          
          <div class="article-quantite">
            <button @click="panierStore.supprimerProduit(article.id)" aria-label="Diminuer la quantité">−</button>
            <span>{{ article.quantite }}</span>
            <button @click="panierStore.ajouterProduit(article)" aria-label="Augmenter la quantité">+</button>
          </div>
          
          <div class="article-total">
            <span>{{ article.totalLigne }} €</span>
            <button 
              @click="panierStore.supprimerProduit(article.id, true)"
              class="btn-supprimer"
              aria-label="Retirer l'article"
            >
              ✕
            </button>
          </div>
        </div>
        
        <!-- RÉCAPITULATIF & PAIEMENT -->
        <div class="recap">
          <div class="recap-ligne">
            <span>Sous-total</span>
            <span>{{ panierStore.total }} €</span>
          </div>
          <div class="recap-ligne">
            <span>Livraison</span>
            <span class="gratuit">Offerte</span>
          </div>

          <div class="recap-separateur"></div>

          <div class="recap-ligne total-final">
            <strong>Total</strong>
            <span>{{ panierStore.total }} €</span>
          </div>

          <!-- BOUTON DE PAIEMENT -->
          <button 
            @click="procederPaiement"
            class="btn-paiement"
            :disabled="enCoursPaiement"
          >
            <span v-if="!enCoursPaiement">
              Procéder au paiement
              <svg class="icone-lock" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="5" y="11" width="14" height="9" rx="1.5" stroke="currentColor" stroke-width="2"/>
                <path d="M8 11V7a4 4 0 1 1 8 0v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
              </svg>
            </span>
            <span v-else class="chargement-texte">Traitement en cours...</span>
          </button>

          <p class="securite">
            <svg class="icone-shield" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
            Paiement 100% sécurisé
          </p>

          <button 
            @click="viderPanier"
            class="btn-vider"
          >
            Vider le panier
          </button>
        </div>
      </div>
    </div>

    <!-- MODAL DE REDIRECTION VERS CONNEXION (Optionnel) -->
    <div v-if="showModalConnexion" class="modal-overlay">
      <div class="modal-contenu">
        <span class="modal-icon">🔐</span>
        <h3>Connexion requise</h3>
        <p>Vous devez être connecté(e) pour passer commande.</p>
        <div class="modal-boutons">
          <button @click="showModalConnexion = false" class="modal-btn modal-btn-annuler">
            Annuler
          </button>
          <button @click="redirigerVersConnexion" class="modal-btn modal-btn-connecter">
            Se connecter
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import BoutonRetour from '@/components/BoutonRetour.vue';
import { usePanierStore } from '@/stores/panier';
import { useUtilisateurStore } from '@/stores/utilisateur';
import { useRouter } from 'vue-router';

const panierStore = usePanierStore();
const utilisateurStore = useUtilisateurStore();
const router = useRouter();

const enCoursPaiement = ref(false);
const showModalConnexion = ref(false);

// ===== VIDER LE PANIER =====
const viderPanier = () => {
  if (confirm('Vider le panier ?')) {
    panierStore.viderPanier();
    router.push('/');
  }
};

// ===== PROCÉDER AU PAIEMENT =====
const procederPaiement = () => {
  // 1. Vérifier si l'utilisateur est connecté
  if (!utilisateurStore.estConnecte) {
    // Afficher la modale de connexion
    showModalConnexion.value = true;
    return;
  }

  // 2. Si connecté, procéder au paiement
  enCoursPaiement.value = true;
  
  // Simulation d'appel API / paiement
  setTimeout(() => {
    enCoursPaiement.value = false;
    router.push('/paiement');
  }, 800);
};

// ===== REDIRIGER VERS LA CONNEXION =====
const redirigerVersConnexion = () => {
  showModalConnexion.value = false;
  // Rediriger vers la page de connexion avec un paramètre pour revenir au panier
  router.push({
    path: '/connexion',
    query: { redirect: '/panier' }
  });
};
</script>

<style scoped>
.page-panier {
  font-family: 'Georgia', 'Times New Roman', serif;
  background: white;
  color: black;
}

.container {
  max-width: 900px;
  margin: 0 auto;
  padding: 0 20px 40px 20px;
}

h1 {
  font-size: 36px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: normal;
  margin-bottom: 5px;
}

.hero-ligne {
  width: 60px;
  height: 2px;
  background: black;
  margin: 5px 0 30px 0;
}

/* ===== PANIER VIDE ===== */
.panier-vide {
  text-align: center;
  padding: 60px 20px;
  border: 2px solid black;
}

.panier-vide .icon {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}

.panier-vide p {
  font-size: 18px;
  margin-bottom: 25px;
}

.btn {
  display: inline-block;
  background: black;
  color: white;
  padding: 12px 35px;
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-family: 'Georgia', serif;
  transition: 0.3s;
}

.btn:hover {
  background: white;
  color: black;
  border: 1px solid black;
}

/* ===== ARTICLES ===== */
.article-panier {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 15px 0;
  border-bottom: 1px solid black;
}

.article-info {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 2;
}

.article-info .image {
  font-size: 30px;
}

.article-info .nom {
  font-size: 16px;
}

.article-info .prix {
  font-size: 16px;
}

.article-quantite {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  justify-content: center;
}

.article-quantite button {
  width: 28px;
  height: 28px;
  border: 1px solid black;
  background: white;
  cursor: pointer;
  font-size: 16px;
  transition: 0.25s;
}

.article-quantite button:hover {
  background: black;
  color: white;
}

.article-total {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
  justify-content: flex-end;
}

.article-total span {
  font-weight: bold;
  font-size: 16px;
}

.btn-supprimer {
  background: white;
  border: 1px solid black;
  padding: 4px 8px;
  cursor: pointer;
  font-size: 14px;
  transition: 0.25s;
}

.btn-supprimer:hover {
  background: black;
  color: white;
}

/* ===== RÉCAPITULATIF & PAIEMENT ===== */
.recap {
  margin-top: 30px;
  padding: 28px 30px;
  border: 1.5px solid black;
  background: white;
}

.recap-ligne {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-family: 'Arial', sans-serif;
  font-size: 14px;
  color: #444;
  padding: 6px 0;
}

.recap-ligne .gratuit {
  color: black;
  font-weight: 600;
  text-transform: uppercase;
  font-size: 12px;
  letter-spacing: 0.5px;
}

.recap-separateur {
  height: 1px;
  background: black;
  margin: 14px 0;
}

.total-final {
  font-family: 'Georgia', serif;
  margin-bottom: 22px;
}

.total-final strong {
  font-size: 20px;
  letter-spacing: 1px;
  color: black;
}

.total-final span {
  font-size: 26px;
  font-weight: bold;
  color: black;
}

/* ===== BOUTON PAIEMENT ===== */
.btn-paiement {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  background: black;
  color: white;
  border: none;
  padding: 16px 0;
  font-size: 14px;
  letter-spacing: 1.5px;
  text-transform: uppercase;
  font-family: 'Arial', sans-serif;
  cursor: pointer;
  border-radius: 2px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.25s ease;
}

.btn-paiement span {
  display: inline-flex;
  align-items: center;
  gap: 10px;
}

.icone-lock {
  width: 15px;
  height: 15px;
}

.btn-paiement:hover:not(:disabled) {
  box-shadow: 3px 3px 0px #ccc;
  transform: translate(-1px, -1px);
}

.btn-paiement:active:not(:disabled) {
  transform: translate(0, 0);
  box-shadow: none;
}

.btn-paiement:disabled {
  background: #555;
  cursor: not-allowed;
}

.chargement-texte {
  display: inline-flex;
  align-items: center;
}

/* ===== SÉCURITÉ ===== */
.securite {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  margin: 14px 0 18px 0;
  font-family: 'Arial', sans-serif;
  font-size: 12px;
  letter-spacing: 0.5px;
  color: #777;
}

.icone-shield {
  width: 13px;
  height: 13px;
}

/* ===== BOUTON VIDER ===== */
.btn-vider {
  width: 100%;
  background: white;
  color: black;
  border: 1px solid black;
  padding: 10px 25px;
  cursor: pointer;
  font-size: 13px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  font-family: 'Arial', sans-serif;
  transition: 0.25s;
}

.btn-vider:hover {
  background: black;
  color: white;
}

/* ===== MODAL DE CONNEXION ===== */
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  backdrop-filter: blur(2px);
}

.modal-contenu {
  background: white;
  padding: 40px 50px;
  max-width: 420px;
  width: 90%;
  border: 2px solid black;
  text-align: center;
  box-shadow: 8px 8px 0px rgba(0, 0, 0, 0.1);
}

.modal-icon {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}

.modal-contenu h3 {
  font-size: 24px;
  letter-spacing: 2px;
  text-transform: uppercase;
  font-weight: normal;
  margin-bottom: 10px;
  font-family: 'Georgia', serif;
}

.modal-contenu p {
  font-size: 16px;
  color: #555;
  margin-bottom: 25px;
  font-family: 'Arial', sans-serif;
}

.modal-boutons {
  display: flex;
  gap: 15px;
  justify-content: center;
}

.modal-btn {
  padding: 10px 30px;
  font-size: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.3s;
  font-family: 'Arial', sans-serif;
}

.modal-btn-annuler {
  background: white;
  color: black;
  border: 1px solid black;
}

.modal-btn-annuler:hover {
  background: #f0f0f0;
}

.modal-btn-connecter {
  background: black;
  color: white;
  border: 1px solid black;
}

.modal-btn-connecter:hover {
  background: #333;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .article-panier {
    flex-wrap: wrap;
    gap: 10px;
  }

  .article-info {
    flex: 1 1 100%;
  }

  .article-quantite {
    flex: 1;
  }

  .article-total {
    flex: 1;
  }

  .recap {
    padding: 20px 18px;
  }

  .modal-contenu {
    padding: 30px 25px;
  }
}
</style>