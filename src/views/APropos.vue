<template>
  <div class="page-a-propos">
    <BoutonRetour />
    
    <div class="container">
      <h1>À propos de nous</h1>
      <div class="hero-ligne"></div>
      
      <div class="contenu">
        <div class="section">
          <h2>Notre histoire</h2>
          <p>
            MonShop est né en 2026 d'une idée simple : rendre le shopping en ligne 
            accessible, fiable et agréable pour tous. Ce qui a commencé comme un petit 
            projet est devenu une plateforme qui connecte des milliers de clients 
            à des produits de qualité.
          </p>
        </div>

        <div class="section">
          <h2>Notre mission</h2>
          <p>
            Offrir une expérience d'achat exceptionnelle en proposant des produits 
            soigneusement sélectionnés, des prix compétitifs et un service client 
            irréprochable. Nous croyons que chaque client mérite le meilleur.
          </p>
        </div>

        <div class="section valeurs">
          <h2>Nos valeurs</h2>
          <div class="grille-valeurs">
            <div class="valeur">
              <span>🤝</span>
              <h3>Confiance</h3>
              <p>La transparence est au cœur de nos relations</p>
            </div>
            <div class="valeur">
              <span>⭐</span>
              <h3>Qualité</h3>
              <p>Nous ne proposons que des produits testés</p>
            </div>
            <div class="valeur">
              <span>💚</span>
              <h3>Écoute</h3>
              <p>Votre satisfaction est notre priorité</p>
            </div>
          </div>
        </div>

        <div class="section equipe">
          <h2>Notre équipe</h2>
          <div class="grille-equipe">
            <div class="membre">
              <span>👨‍💼</span>
              <h3>José Blessed</h3>
              <p>Fondateur & CEO</p>
            </div>
            <div class="membre">
              <span>👩‍💻</span>
              <h3>GUIDO-LOKOSSOU Olympe</h3>
              <p>Responsable produit</p>
            </div>
            <div class="membre">
              <span>👨‍🎨</span>
              <h3>Pierre Bismark</h3>
              <p>Designer</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import BoutonRetour from '@/components/BoutonRetour.vue';
</script>

<style scoped>
.page-a-propos {
  font-family: 'Arial', sans-serif;
  background: white;
  color: black;
}

.container {
  max-width: 900px;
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

.contenu {
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.section h2 {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 12px;
  letter-spacing: 1px;
}

.section p {
  font-size: 16px;
  line-height: 1.8;
  color: #444;
}

/* ===== VALEURS ===== */
.grille-valeurs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 15px;
}

.valeur {
  text-align: center;
  padding: 25px 20px;
  border: 1px solid #e0e0e0;
  transition: 0.3s;
}

.valeur:hover {
  border-color: black;
}

.valeur span {
  font-size: 36px;
  display: block;
  margin-bottom: 10px;
}

.valeur h3 {
  font-size: 18px;
  font-weight: 600;
  margin: 0 0 8px 0;
}

.valeur p {
  font-size: 14px;
  color: #777;
  margin: 0;
}

/* ===== ÉQUIPE ===== */
.grille-equipe {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
  margin-top: 15px;
}

.membre {
  text-align: center;
  padding: 25px 20px;
  border: 1px solid #e0e0e0;
}

.membre span {
  font-size: 40px;
  display: block;
  margin-bottom: 10px;
}

.membre h3 {
  font-size: 17px;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.membre p {
  font-size: 14px;
  color: #777;
  margin: 0;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .grille-valeurs,
  .grille-equipe {
    grid-template-columns: 1fr;
  }
}
</style>