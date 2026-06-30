<template>
  <div class="page-confirmation">
    <div class="container">
      <div class="confirmation-box">
        <span class="icone-succes">✅</span>
        <h1>Commande confirmée !</h1>
        <p class="sous-titre">Merci pour votre achat</p>
        <div class="hero-ligne"></div>
        
        <div class="recap-commande">
          <div class="recap-ligne">
            <span>Numéro de commande</span>
            <strong>#{{ numeroCommande }}</strong>
          </div>
          <div class="recap-ligne">
            <span>Date</span>
            <strong>{{ dateCommande }}</strong>
          </div>
          <div class="recap-ligne">
            <span>Total</span>
            <strong>{{ total }} €</strong>
          </div>
          <div class="recap-ligne">
            <span>Articles</span>
            <strong>{{ nombreArticles }}</strong>
          </div>
        </div>
        
        <p class="message">
          Un email de confirmation vous a été envoyé.<br />
          Vous serez notifié de l'expédition de votre commande.
        </p>
        
        <div class="actions">
          <router-link to="/" class="btn btn-accueil">
            🏠 Retour à l'accueil
          </router-link>
          <router-link to="/produits" class="btn btn-produits">
            🛍️ Continuer mes achats
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { usePanierStore } from '@/stores/panier';

const panierStore = usePanierStore();

const numeroCommande = ref('');
const dateCommande = ref('');
const total = computed(() => panierStore.total);
const nombreArticles = computed(() => panierStore.nombreArticles);

onMounted(() => {
  // Générer un numéro de commande aléatoire
  numeroCommande.value = 'CMD-' + Date.now().toString().slice(-8);
  
  // Date formatée
  const now = new Date();
  dateCommande.value = now.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
});
</script>

<style scoped>
.page-confirmation {
  font-family: 'Arial', sans-serif;
  background: white;
  color: black;
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.container {
  max-width: 600px;
  margin: 0 auto;
  padding: 40px 20px;
}

.confirmation-box {
  border: 2px solid black;
  padding: 50px 40px;
  text-align: center;
}

.icone-succes {
  font-size: 64px;
  display: block;
  margin-bottom: 15px;
}

.confirmation-box h1 {
  font-size: 32px;
  font-weight: 700;
  margin: 0 0 5px 0;
}

.sous-titre {
  font-size: 18px;
  color: #666;
  margin: 0 0 15px 0;
}

.hero-ligne {
  width: 60px;
  height: 3px;
  background: black;
  margin: 0 auto 25px auto;
}

/* ===== RÉCAPITULATIF ===== */
.recap-commande {
  text-align: left;
  border: 1px solid #e0e0e0;
  padding: 20px;
  margin-bottom: 25px;
}

.recap-ligne {
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
}

.recap-ligne:not(:last-child) {
  border-bottom: 1px solid #f0f0f0;
}

.recap-ligne span {
  color: #666;
}

.recap-ligne strong {
  font-weight: 600;
}

.message {
  font-size: 15px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 30px;
}

/* ===== ACTIONS ===== */
.actions {
  display: flex;
  gap: 15px;
  flex-wrap: wrap;
  justify-content: center;
}

.btn {
  display: inline-block;
  padding: 12px 30px;
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 1px;
  transition: 0.3s;
  font-weight: 600;
}

.btn-accueil {
  background: black;
  color: white;
  border: 1px solid black;
}

.btn-accueil:hover {
  background: white;
  color: black;
}

.btn-produits {
  background: white;
  color: black;
  border: 1px solid black;
}

.btn-produits:hover {
  background: black;
  color: white;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 480px) {
  .confirmation-box {
    padding: 30px 20px;
  }

  .actions {
    flex-direction: column;
  }
}
</style>