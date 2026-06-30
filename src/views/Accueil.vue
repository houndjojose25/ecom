<template>
  <div class="accueil">
    <!-- SECTION HERO - GRANDE BANNIÈRE -->
    <section class="hero">
      <div class="hero-contenu">
        <h1 class="hero-titre">MonShop</h1>
        <p class="hero-sous-titre">Votre partenaire commerce</p>
        <div class="hero-ligne"></div>
        <p class="hero-description">
          Des produits de qualité, une livraison rapide<br />
          et un service client à votre écoute.
        </p>
        <router-link to="/produits" class="btn-hero">
          Découvrir nos produits
        </router-link>
      </div>
    </section>

    <!-- SECTION À PROPOS -->
    <section class="a-propos">
      <div class="container">
        <h2>À propos de nous</h2>
        <div class="hero-ligne"></div>
        <p class="texte-a-propos">
          MonShop est une plateforme de vente en ligne créée en 2026 avec une mission simple : 
          rendre le shopping en ligne simple, rapide et fiable. Nous sélectionnons pour vous 
          les meilleurs produits du marché, des plus accessibles aux plus premium, toujours 
          avec un rapport qualité-prix irréprochable.
        </p>
        <div class="chiffres">
          <div class="chiffre">
            <span class="nombre">500+</span>
            <span class="label">Clients satisfaits</span>
          </div>
          <div class="chiffre">
            <span class="nombre">1500+</span>
            <span class="label">Produits vendus</span>
          </div>
          <div class="chiffre">
            <span class="nombre">99%</span>
            <span class="label">Taux de satisfaction</span>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION SERVICES -->
    <section class="services">
      <div class="container">
        <h2>Nos services</h2>
        <div class="hero-ligne"></div>
        <div class="grille-services">
          <div class="service">
            <span class="icone">📦</span>
            <h3>Livraison express</h3>
            <p>Livraison en 24-48h partout au Bénin. Suivi en temps réel.</p>
          </div>
          <div class="service">
            <span class="icone">🔒</span>
            <h3>Paiement sécurisé</h3>
            <p>Transactions 100% sécurisées. Données bancaires jamais stockées.</p>
          </div>
          <div class="service">
            <span class="icone">🔄</span>
            <h3>Retour garanti</h3>
            <p>Retour gratuit sous 30 jours, sans poser de questions.</p>
          </div>
          <div class="service">
            <span class="icone">💬</span>
            <h3>Support client</h3>
            <p>Équipe dédiée du lundi au samedi de 8h à 20h.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION POURQUOI NOUS -->
    <section class="pourquoi">
      <div class="container">
        <h2>Pourquoi nous choisir ?</h2>
        <div class="hero-ligne"></div>
        <div class="grille-avantages">
          <div class="avantage">
            <span class="check">✦</span>
            <div>
              <h4>Qualité garantie</h4>
              <p>Des produits soigneusement sélectionnés</p>
            </div>
          </div>
          <div class="avantage">
            <span class="check">✦</span>
            <div>
              <h4>Livraison rapide</h4>
              <p>Expédition sous 24h, livraison en 48h</p>
            </div>
          </div>
          <div class="avantage">
            <span class="check">✦</span>
            <div>
              <h4>Service client réactif</h4>
              <p>Réponse sous 2h maximum</p>
            </div>
          </div>
          <div class="avantage">
            <span class="check">✦</span>
            <div>
              <h4>Paiement sécurisé</h4>
              <p>Certification SSL, transactions protégées</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION CTA FINALE -->
    <section class="cta-final">
      <div class="container">
        <h2>Prêt à passer commande ?</h2>
        <p>Des milliers de clients nous font déjà confiance</p>
        <router-link to="/produits" class="btn-cta">
          Voir tous les produits
        </router-link>
      </div>
    </section>
  </div>
</template>

<script setup>
// Page d'accueil - sans logique spécifique
</script>

<style scoped>
/* ===== STYLES GÉNÉRAUX ===== */
.accueil {
  font-family: 'Georgia', 'Times New Roman', serif;
  background: white;
  color: black;
}

.container {
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 20px;
}

h2 {
  font-size: 32px;
  letter-spacing: 3px;
  text-transform: uppercase;
  margin-bottom: 10px;
  font-weight: normal;
}

.hero-ligne {
  width: 60px;
  height: 2px;
  background: black;
  margin: 10px auto 30px auto;
}

section {
  padding: 70px 0;
}

/* ===== HERO ===== */
.hero {
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  background: white;
  border-bottom: 2px solid black;
}

.hero-contenu {
  max-width: 700px;
  padding: 20px;
}

.hero-titre {
  font-size: 72px;
  letter-spacing: 8px;
  text-transform: uppercase;
  font-weight: normal;
  margin-bottom: 10px;
}

.hero-sous-titre {
  font-size: 20px;
  letter-spacing: 4px;
  text-transform: uppercase;
  opacity: 0.7;
}

.hero-ligne {
  width: 80px;
  height: 2px;
  background: black;
  margin: 25px auto;
}

.hero-description {
  font-size: 18px;
  line-height: 1.8;
  margin-bottom: 35px;
}

.btn-hero {
  display: inline-block;
  background: black;
  color: white;
  padding: 14px 45px;
  text-decoration: none;
  font-size: 16px;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: 0.4s;
  font-family: 'Georgia', serif;
}

.btn-hero:hover {
  background: white;
  color: black;
  border: 1px solid black;
}

/* ===== À PROPOS ===== */
.a-propos {
  background: white;
  border-bottom: 2px solid black;
}

.a-propos h2 {
  text-align: center;
}

.texte-a-propos {
  font-size: 17px;
  line-height: 1.9;
  max-width: 800px;
  margin: 0 auto 40px auto;
  text-align: center;
  font-family: 'Arial', sans-serif;
}

.chiffres {
  display: flex;
  justify-content: center;
  gap: 60px;
  flex-wrap: wrap;
}

.chiffre {
  text-align: center;
}

.chiffre .nombre {
  display: block;
  font-size: 42px;
  font-weight: bold;
  letter-spacing: 2px;
}

.chiffre .label {
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
  opacity: 0.7;
}

/* ===== SERVICES ===== */
.services {
  background: white;
  border-bottom: 2px solid black;
}

.services h2 {
  text-align: center;
}

.grille-services {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.service {
  text-align: center;
  padding: 30px 20px;
  border: 1px solid black;
  transition: 0.3s;
}

.service:hover {
  background: black;
  color: white;
}

.service:hover h3,
.service:hover p {
  color: white;
}

.service .icone {
  font-size: 40px;
  display: block;
  margin-bottom: 15px;
}

.service h3 {
  font-size: 18px;
  letter-spacing: 1px;
  margin-bottom: 10px;
  font-weight: normal;
}

.service p {
  font-size: 14px;
  line-height: 1.6;
  font-family: 'Arial', sans-serif;
}

/* ===== POURQUOI NOUS ===== */
.pourquoi {
  background: white;
  border-bottom: 2px solid black;
}

.pourquoi h2 {
  text-align: center;
}

.grille-avantages {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.avantage {
  display: flex;
  align-items: center;
  gap: 18px;
  padding: 18px 20px;
  border: 1px solid black;
}

.avantage .check {
  font-size: 24px;
}

.avantage h4 {
  font-size: 16px;
  letter-spacing: 1px;
  margin: 0 0 3px 0;
  font-weight: normal;
}

.avantage p {
  font-size: 14px;
  margin: 0;
  font-family: 'Arial', sans-serif;
  opacity: 0.8;
}

/* ===== CTA FINAL ===== */
.cta-final {
  background: black;
  color: white;
  text-align: center;
}

.cta-final h2 {
  color: white;
  font-size: 36px;
}

.cta-final .hero-ligne {
  background: white;
}

.cta-final p {
  font-size: 18px;
  opacity: 0.8;
  margin-bottom: 30px;
  font-family: 'Arial', sans-serif;
}

.btn-cta {
  display: inline-block;
  background: white;
  color: black;
  padding: 14px 45px;
  text-decoration: none;
  font-size: 16px;
  letter-spacing: 2px;
  text-transform: uppercase;
  transition: 0.4s;
  font-family: 'Georgia', serif;
}

.btn-cta:hover {
  background: black;
  color: white;
  border: 1px solid white;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 992px) {
  .grille-services {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .hero-titre {
    font-size: 48px;
    letter-spacing: 4px;
  }

  .hero-sous-titre {
    font-size: 16px;
  }

  .chiffres {
    gap: 30px;
  }

  .grille-services {
    grid-template-columns: 1fr;
  }

  .grille-avantages {
    grid-template-columns: 1fr;
  }

  section {
    padding: 50px 0;
  }

  .btn-hero {
    padding: 12px 30px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .hero-titre {
    font-size: 36px;
  }

  .chiffre .nombre {
    font-size: 32px;
  }
}
</style>