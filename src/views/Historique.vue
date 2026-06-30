<template>
  <div class="page-historique">
    <BoutonRetour />
    
    <div class="container">
      <h1>📋 Historique des commandes</h1>
      <div class="hero-ligne"></div>
      
      <div v-if="commandesStore.totalCommandes === 0" class="vide">
        <span>📦</span>
        <h3>Aucune commande</h3>
        <p>Vous n'avez pas encore passé de commande.</p>
        <router-link to="/produits" class="btn">
          Découvrir nos produits
        </router-link>
      </div>
      
      <div v-else class="liste-commandes">
        <div 
          v-for="commande in commandesStore.commandesTriees" 
          :key="commande.id"
          class="commande"
        >
          <div class="commande-header">
            <div>
              <strong>#{{ commande.id }}</strong>
              <span class="date">{{ formaterDate(commande.date) }}</span>
            </div>
            <span :class="['status', commande.status]">
              {{ commande.status }}
            </span>
          </div>
          
          <div class="commande-body">
            <div class="commande-articles">
              <div 
                v-for="article in commande.articles" 
                :key="article.id"
                class="article-commande"
              >
                <span>{{ article.image }}</span>
                <span>{{ article.nom }}</span>
                <span>×{{ article.quantite }}</span>
                <span>{{ article.prix * article.quantite }} €</span>
              </div>
            </div>
            <div class="commande-total">
              <span>Total</span>
              <strong>{{ commande.total }} €</strong>
            </div>
            <button 
              @click="supprimerCommande(commande.id)"
              class="btn-supprimer-commande"
            >
              Supprimer
            </button>
          </div>
        </div>
        
        <button @click="viderHistorique" class="btn-vider-historique">
          🗑️ Vider tout l'historique
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue';
import BoutonRetour from '@/components/BoutonRetour.vue';
import { useCommandesStore } from '@/stores/commandes';

const commandesStore = useCommandesStore();

onMounted(() => {
  commandesStore.chargerCommandes();
});

const formaterDate = (dateISO) => {
  const date = new Date(dateISO);
  return date.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

const supprimerCommande = (id) => {
  if (confirm('Supprimer cette commande ?')) {
    commandesStore.supprimerCommande(id);
  }
};

const viderHistorique = () => {
  if (confirm('Vider tout l\'historique ?')) {
    commandesStore.viderHistorique();
  }
};
</script>

<style scoped>
.page-historique {
  font-family: 'Arial', sans-serif;
  background: white;
  color: black;
}

.container {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 20px 40px 20px;
}

h1 {
  font-size: 32px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: 700;
  margin-bottom: 5px;
}

.hero-ligne {
  width: 60px;
  height: 3px;
  background: black;
  margin: 5px 0 30px 0;
}

/* ===== VIDE ===== */
.vide {
  text-align: center;
  padding: 60px 20px;
  border: 2px solid black;
}

.vide span {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}

.vide h3 {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.vide p {
  color: #888;
  margin-bottom: 25px;
}

.vide .btn {
  display: inline-block;
  background: black;
  color: white;
  padding: 12px 35px;
  text-decoration: none;
  font-size: 14px;
  letter-spacing: 1px;
  text-transform: uppercase;
  font-weight: 600;
  transition: 0.3s;
}

.vide .btn:hover {
  background: #333;
}

/* ===== COMMANDES ===== */
.commande {
  border: 1px solid #e0e0e0;
  margin-bottom: 20px;
  transition: 0.3s;
}

.commande:hover {
  border-color: black;
}

.commande-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background: #f8f8f8;
  border-bottom: 1px solid #eee;
}

.commande-header strong {
  font-size: 15px;
}

.commande-header .date {
  font-size: 13px;
  color: #888;
  margin-left: 15px;
}

.status {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  padding: 4px 12px;
  font-weight: 600;
}

.status.En-cours-de-traitement {
  background: #f0f0f0;
  color: #666;
}

.status.Expédiée {
  background: #e8f5e9;
  color: #2e7d32;
}

.status.Livrée {
  background: #e8f5e9;
  color: #1b5e20;
}

.commande-body {
  padding: 15px 20px;
}

.commande-articles {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 15px;
}

.article-commande {
  display: grid;
  grid-template-columns: 30px 1fr 50px 70px;
  gap: 10px;
  align-items: center;
  font-size: 14px;
  padding: 5px 0;
  border-bottom: 1px solid #f5f5f5;
}

.article-commande span:last-child {
  text-align: right;
  font-weight: 600;
}

.commande-total {
  display: flex;
  justify-content: space-between;
  padding-top: 12px;
  border-top: 2px solid black;
  font-size: 16px;
}

.commande-total strong {
  font-size: 20px;
}

.btn-supprimer-commande {
  margin-top: 12px;
  background: white;
  color: #d32f2f;
  border: 1px solid #d32f2f;
  padding: 6px 16px;
  cursor: pointer;
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  transition: 0.3s;
}

.btn-supprimer-commande:hover {
  background: #d32f2f;
  color: white;
}

.btn-vider-historique {
  width: 100%;
  background: white;
  color: black;
  border: 1px solid black;
  padding: 12px 0;
  cursor: pointer;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  transition: 0.3s;
  font-weight: 600;
}

.btn-vider-historique:hover {
  background: black;
  color: white;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 480px) {
  .commande-header {
    flex-direction: column;
    gap: 8px;
    align-items: flex-start;
  }

  .article-commande {
    grid-template-columns: 25px 1fr 35px 55px;
    font-size: 13px;
  }
}
</style>