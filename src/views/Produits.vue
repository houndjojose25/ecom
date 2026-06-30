<template>
  <div class="page-produits">
    <BoutonRetour />
    
    <div class="container">
      <!-- EN-TÊTE -->
      <div class="header">
        <div>
          <h1>Nos produits</h1>
          <div class="hero-ligne"></div>
        </div>
        <span class="compteur">{{ produitsFiltres.length }} produits</span>
      </div>
      
      <!-- BARRE DE RECHERCHE + CATÉGORIES -->
      <div class="filtres">
        <div class="barre-recherche">
          <div class="recherche-wrapper">
            <span class="icone-recherche">🔍</span>
            <input 
              v-model="termeRecherche" 
              type="text" 
              placeholder="Rechercher un produit..."
              class="input-recherche"
            />
            <button v-if="termeRecherche" @click="termeRecherche = ''" class="btn-effacer">
              ✕
            </button>
          </div>
          <span class="resultats">{{ produitsFiltres.length }} résultat(s)</span>
        </div>
        
        <!-- CATÉGORIES -->
        <div class="categories">
          <button 
            @click="categorieSelectionnee = ''"
            :class="['btn-categorie', { active: categorieSelectionnee === '' }]"
          >
            Tous
          </button>
          <button 
            v-for="cat in categories" 
            :key="cat"
            @click="categorieSelectionnee = cat"
            :class="['btn-categorie', { active: categorieSelectionnee === cat }]"
          >
            {{ cat }}
          </button>
        </div>
      </div>
      
      <!-- CHARGEMENT / ERREUR -->
      <div v-if="produitsStore.chargement" class="loading">
        <span class="spinner"></span>
        Chargement...
      </div>
      
      <div v-else-if="produitsStore.erreur" class="erreur">
        ⚠️ {{ produitsStore.erreur }}
      </div>
      
      <!-- LISTE DES PRODUITS -->
      <div v-else>
        <div v-if="produitsFiltres.length === 0" class="aucun-resultat">
          <span class="icon">🔍</span>
          <h3>Aucun produit trouvé</h3>
          <p>Essayez de modifier votre recherche</p>
        </div>
        
        <div v-else class="produits-grid">
          <div 
            v-for="produit in produitsFiltres" 
            :key="produit.id"
            class="carte-produit"
          >
            <div class="carte-image">
              <span class="emoji">{{ produit.image }}</span>
              <span v-if="produit.categorie" class="badge-categorie">
                {{ produit.categorie }}
              </span>
            </div>
            
            <div class="carte-body">
              <h3>{{ produit.nom }}</h3>
              <p class="description">{{ produit.description }}</p>
              <div class="carte-footer">
                <span class="prix">{{ produit.prix }} €</span>
                <button 
                  @click="ajouterAuPanier(produit)" 
                  class="btn-ajouter"
                >
                  Ajouter
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import BoutonRetour from '@/components/BoutonRetour.vue';
import { useProduitsStore } from '@/stores/produits';
import { usePanierStore } from '@/stores/panier';

const produitsStore = useProduitsStore();
const panierStore = usePanierStore();

const termeRecherche = ref('');
const categorieSelectionnee = ref('');

// Extraire les catégories uniques
const categories = computed(() => {
  const cats = new Set();
  produitsStore.produits.forEach(p => {
    if (p.categorie) cats.add(p.categorie);
  });
  return Array.from(cats);
});

const produitsFiltres = computed(() => {
  let resultats = produitsStore.produits;
  
  // Filtre par catégorie
  if (categorieSelectionnee.value) {
    resultats = resultats.filter(p => p.categorie === categorieSelectionnee.value);
  }
  
  // Filtre par recherche
  if (termeRecherche.value.trim()) {
    const recherche = termeRecherche.value.toLowerCase().trim();
    resultats = resultats.filter(p => {
      return p.nom.toLowerCase().includes(recherche) ||
             p.description.toLowerCase().includes(recherche);
    });
  }
  
  return resultats;
});

onMounted(() => {
  produitsStore.chargerProduits();
});

const ajouterAuPanier = (produit) => {
  panierStore.ajouterProduit(produit);
};
</script>

<style scoped>
.page-produits {
  font-family: 'Arial', sans-serif;
  background: white;
  color: black;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px 40px 20px;
}

/* ===== EN-TÊTE ===== */
.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 10px;
}

.header h1 {
  font-size: 28px;
  letter-spacing: 3px;
  text-transform: uppercase;
  font-weight: 700;
  margin: 0;
}

.hero-ligne {
  width: 60px;
  height: 3px;
  background: black;
  margin-top: 5px;
}

.compteur {
  font-size: 14px;
  color: #888;
  padding-bottom: 5px;
}

/* ===== FILTRES ===== */
.filtres {
  margin: 25px 0 35px 0;
}

.barre-recherche {
  display: flex;
  align-items: center;
  gap: 20px;
  margin-bottom: 15px;
}

.recherche-wrapper {
  flex: 1;
  position: relative;
  display: flex;
  align-items: center;
  border: 2px solid black;
  background: white;
  transition: 0.3s;
}

.recherche-wrapper:focus-within {
  border-color: #444;
}

.icone-recherche {
  padding: 0 12px 0 15px;
  font-size: 16px;
  opacity: 0.5;
}

.input-recherche {
  flex: 1;
  padding: 12px 10px;
  border: none;
  font-size: 15px;
  background: transparent;
  color: black;
  outline: none;
  font-family: 'Arial', sans-serif;
}

.btn-effacer {
  background: none;
  border: none;
  padding: 0 15px;
  font-size: 14px;
  cursor: pointer;
  color: #999;
  transition: 0.3s;
}

.btn-effacer:hover {
  color: black;
}

.resultats {
  font-size: 13px;
  color: #888;
  white-space: nowrap;
  font-weight: 500;
  letter-spacing: 0.5px;
}

/* ===== CATÉGORIES ===== */
.categories {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.btn-categorie {
  background: white;
  color: black;
  border: 1px solid #ccc;
  padding: 6px 18px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  transition: 0.3s;
  font-family: 'Arial', sans-serif;
}

.btn-categorie:hover {
  border-color: black;
}

.btn-categorie.active {
  background: black;
  color: white;
  border-color: black;
}

/* ===== CHARGEMENT ===== */
.loading {
  text-align: center;
  padding: 60px 20px;
  font-size: 16px;
  color: #888;
}

.spinner {
  display: inline-block;
  width: 30px;
  height: 30px;
  border: 2px solid #ccc;
  border-top-color: black;
  border-radius: 50%;
  animation: spin 0.8s linear infinite;
  margin-right: 12px;
  vertical-align: middle;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.erreur {
  text-align: center;
  padding: 40px 20px;
  font-size: 16px;
  border: 1px solid black;
}

/* ===== AUCUN RÉSULTAT ===== */
.aucun-resultat {
  text-align: center;
  padding: 60px 20px;
  border: 2px solid black;
}

.aucun-resultat .icon {
  font-size: 48px;
  display: block;
  margin-bottom: 15px;
}

.aucun-resultat h3 {
  font-size: 22px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.aucun-resultat p {
  color: #888;
  margin: 0;
}

/* ===== GRILLE PRODUITS ===== */
.produits-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 25px;
  padding: 5px 0;
}

/* ===== CARTE PRODUIT ===== */
.carte-produit {
  background: white;
  border: 1px solid #e0e0e0;
  transition: 0.3s ease;
  display: flex;
  flex-direction: column;
}

.carte-produit:hover {
  border-color: black;
  transform: translateY(-4px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.06);
}

.carte-image {
  background: #f8f8f8;
  padding: 30px 20px 20px 20px;
  text-align: center;
  border-bottom: 1px solid #eee;
  position: relative;
}

.carte-image .emoji {
  font-size: 56px;
  display: block;
}

.badge-categorie {
  position: absolute;
  top: 10px;
  left: 10px;
  background: black;
  color: white;
  padding: 3px 10px;
  font-size: 10px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.carte-body {
  padding: 18px 18px 20px 18px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.carte-body h3 {
  font-size: 17px;
  font-weight: 700;
  margin: 0 0 5px 0;
  letter-spacing: 0.3px;
}

.carte-body .description {
  font-size: 13px;
  color: #777;
  margin: 0 0 15px 0;
  line-height: 1.5;
  flex: 1;
}

.carte-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 5px;
  padding-top: 12px;
  border-top: 1px solid #f0f0f0;
}

.carte-footer .prix {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.5px;
}

.btn-ajouter {
  background: black;
  color: white;
  border: none;
  padding: 8px 20px;
  font-size: 13px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.25s;
  font-weight: 600;
}

.btn-ajouter:hover {
  background: #333;
  transform: scale(1.02);
}

.btn-ajouter:active {
  transform: scale(0.97);
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .header {
    flex-direction: column;
    align-items: flex-start;
    gap: 5px;
  }

  .barre-recherche {
    flex-direction: column;
    gap: 12px;
  }

  .resultats {
    align-self: flex-start;
  }

  .produits-grid {
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 18px;
  }
}

@media (max-width: 480px) {
  .produits-grid {
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .carte-body {
    padding: 12px;
  }

  .carte-body h3 {
    font-size: 14px;
  }

  .carte-footer .prix {
    font-size: 16px;
  }

  .btn-ajouter {
    font-size: 11px;
    padding: 6px 12px;
  }

  .carte-image .emoji {
    font-size: 36px;
  }

  .categories {
    gap: 6px;
  }

  .btn-categorie {
    font-size: 12px;
    padding: 4px 12px;
  }
}
</style>