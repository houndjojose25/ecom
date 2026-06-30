<template>
  <div id="app" :class="{ 'dark-mode': theme === 'dark' }">
    <!-- BARRE DE NAVIGATION -->
    <nav class="navbar">
      <div class="nav-container">
        <!-- Logo + Retour -->
        <div class="nav-left">
          <router-link to="/" class="logo">
            🛍️ MonShop
          </router-link>
        </div>
        
        <!-- Liens de navigation -->
        <div class="nav-links">
          <router-link to="/" class="nav-link">Accueil</router-link>
          <router-link to="/produits" class="nav-link">Produits</router-link>
          <router-link to="/panier" class="nav-link panier-link">
            Panier
            <span v-if="panierStore.nombreArticles > 0" class="badge">
              {{ panierStore.nombreArticles }}
            </span>
          </router-link>
          
          <!-- NOUVEAUX LIENS -->
          <router-link to="/a-propos" class="nav-link">À propos</router-link>
          <router-link to="/contact" class="nav-link">Contact</router-link>
          <router-link to="/historique" class="nav-link">Historique</router-link>
          
          <!-- Connexion / Utilisateur -->
          <router-link 
            v-if="!utilisateurStore.estConnecte" 
            to="/connexion" 
            class="nav-link btn-connexion"
          >
            Connexion
          </router-link>
          
          <span v-else class="utilisateur-info">
            👋 {{ utilisateurStore.nomComplet }}
            <button @click="deconnecter" class="btn-deconnexion">
              Déconnexion
            </button>
          </span>
          
          <!-- MODE SOMBRE -->
          <ThemeToggle />
        </div>
      </div>
    </nav>

    <!-- CONTENU PRINCIPAL -->
    <main class="main-content">
      <router-view />
    </main>

    <!-- PIED DE PAGE -->
    <footer class="footer">
      <div class="footer-container">
        <div class="footer-col">
          <h4>🛍️ MonShop</h4>
          <p>Votre partenaire commerce depuis 2024</p>
        </div>
        <div class="footer-col">
          <h4>Liens utiles</h4>
          <router-link to="/">Accueil</router-link>
          <router-link to="/produits">Produits</router-link>
          <router-link to="/a-propos">À propos</router-link>
          <router-link to="/contact">Contact</router-link>
        </div>
        <div class="footer-col">
          <h4>Mon compte</h4>
          <router-link to="/connexion">Connexion</router-link>
          <router-link to="/inscription">Inscription</router-link>
          <router-link to="/historique">Historique</router-link>
        </div>
        <div class="footer-col">
          <h4>Contact</h4>
          <p>📧 contact@monshop.com</p>
          <p>📞 +229 01 23 45 67</p>
          <p>📍 Cotonou, Bénin</p>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 MonShop - Tous droits réservés</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { usePanierStore } from './stores/panier';
import { useUtilisateurStore } from './stores/utilisateur';
import ThemeToggle from './components/ThemeToggle.vue';

const router = useRouter();
const panierStore = usePanierStore();
const utilisateurStore = useUtilisateurStore();
const theme = ref('light');

// Appliquer le thème sauvegardé
onMounted(() => {
  const saved = localStorage.getItem('theme');
  if (saved) {
    theme.value = saved;
    appliquerTheme(saved);
  }
  utilisateurStore.verifierSession();
});

const appliquerTheme = (theme) => {
  document.documentElement.style.setProperty('--bg', theme === 'dark' ? '#1a1a1a' : '#ffffff');
  document.documentElement.style.setProperty('--text', theme === 'dark' ? '#ffffff' : '#000000');
  document.documentElement.style.setProperty('--border', theme === 'dark' ? '#444' : '#ccc');
};

const deconnecter = () => {
  utilisateurStore.deconnexion();
  router.push('/');
};
</script>

<style>
/* ===== VARIABLES CSS ===== */
:root {
  --bg: #ffffff;
  --text: #000000;
  --border: #ccc;
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  background: var(--bg);
  color: var(--text);
  font-family: 'Arial', sans-serif;
  transition: background 0.3s, color 0.3s;
}

#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: var(--bg);
  color: var(--text);
}

/* ===== NAVBAR ===== */
.navbar {
  background: black;
  color: white;
  padding: 12px 20px;
  position: sticky;
  top: 0;
  z-index: 100;
  border-bottom: 1px solid #333;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo {
  color: white;
  text-decoration: none;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 1px;
}

.nav-links {
  display: flex;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
}

.nav-link {
  color: #ccc;
  text-decoration: none;
  font-size: 14px;
  transition: 0.3s;
  font-weight: 500;
  padding: 6px 10px;
}

.nav-link:hover {
  color: white;
}

.router-link-active {
  color: white !important;
}

.panier-link {
  position: relative;
}

.badge {
  background: #d32f2f;
  color: white;
  border-radius: 50%;
  padding: 1px 7px;
  font-size: 11px;
  margin-left: 4px;
}

.btn-connexion {
  background: white;
  color: black;
  padding: 6px 16px;
  border-radius: 2px;
}

.btn-connexion:hover {
  background: #ddd;
  color: black;
}

.utilisateur-info {
  display: flex;
  align-items: center;
  gap: 10px;
  color: white;
  font-size: 14px;
}

.btn-deconnexion {
  background: #d32f2f;
  color: white;
  border: none;
  padding: 4px 12px;
  cursor: pointer;
  font-size: 12px;
  transition: 0.3s;
}

.btn-deconnexion:hover {
  background: #b71c1c;
}

/* ===== MAIN ===== */
.main-content {
  flex: 1;
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px 20px 40px 20px;
  width: 100%;
  background: var(--bg);
  color: var(--text);
}

/* ===== FOOTER ===== */
.footer {
  background: black;
  color: white;
  padding: 40px 20px 15px 20px;
  border-top: 1px solid #333;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 30px;
}

.footer-col h4 {
  font-size: 16px;
  margin-bottom: 12px;
  letter-spacing: 1px;
  color: white;
}

.footer-col p {
  font-size: 14px;
  color: #aaa;
  line-height: 1.8;
  margin: 0;
}

.footer-col a {
  display: block;
  color: #aaa;
  text-decoration: none;
  font-size: 14px;
  line-height: 2;
  transition: 0.3s;
}

.footer-col a:hover {
  color: white;
}

.footer-bottom {
  max-width: 1200px;
  margin: 20px auto 0 auto;
  padding-top: 15px;
  border-top: 1px solid #333;
  text-align: center;
  font-size: 13px;
  color: #666;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .nav-container {
    flex-direction: column;
    align-items: stretch;
    gap: 8px;
  }

  .nav-links {
    justify-content: center;
    gap: 8px;
  }

  .nav-link {
    font-size: 13px;
    padding: 4px 8px;
  }

  .footer-container {
    grid-template-columns: 1fr 1fr;
    gap: 20px;
  }
}

@media (max-width: 480px) {
  .footer-container {
    grid-template-columns: 1fr;
    text-align: center;
  }

  .nav-links {
    gap: 5px;
  }

  .nav-link {
    font-size: 12px;
  }

  .logo {
    font-size: 18px;
  }
}
</style>