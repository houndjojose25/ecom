<template>
  <div class="page-connexion">
    <BoutonRetour />
    
    <div class="container">
      <h1>Connexion</h1>
      <div class="hero-ligne"></div>
      
      <div v-if="messageErreur" class="erreur">
        {{ messageErreur }}
      </div>
      
      <form @submit.prevent="seConnecter" class="form">
        <div class="form-group">
          <label for="email">Email</label>
          <input 
            id="email"
            v-model="email" 
            type="email" 
            placeholder="votre@email.com" 
            required
          />
        </div>
        
        <div class="form-group">
          <label for="password">Mot de passe</label>
          <input 
            id="password"
            v-model="motDePasse" 
            type="password" 
            placeholder="Votre mot de passe" 
            required
          />
        </div>
        
        <button type="submit" class="btn-connexion" :disabled="chargement">
          {{ chargement ? 'Connexion...' : 'Se connecter' }}
        </button>
        
        <p class="lien">
          Pas encore de compte ? 
          <router-link to="/inscription">Inscrivez-vous</router-link>
        </p>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import BoutonRetour from '@/components/BoutonRetour.vue';
import { useRouter } from 'vue-router';
import { useUtilisateurStore } from '@/stores/utilisateur';

const router = useRouter();
const utilisateurStore = useUtilisateurStore();

const email = ref('');
const motDePasse = ref('');
const chargement = ref(false);
const messageErreur = ref('');

const seConnecter = async () => {
  messageErreur.value = '';
  chargement.value = true;
  
  const resultat = await utilisateurStore.connexion(email.value, motDePasse.value);
  
  chargement.value = false;
  
  if (resultat.success) {
    router.push('/');
  } else {
    messageErreur.value = resultat.message || 'Erreur de connexion';
  }
};
</script>

<style scoped>
.page-connexion {
  font-family: 'Georgia', 'Times New Roman', serif;
  background: white;
  color: black;
}

.container {
  max-width: 450px;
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

.erreur {
  border: 1px solid black;
  padding: 12px;
  margin-bottom: 20px;
  text-align: center;
  font-family: 'Arial', sans-serif;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 6px;
  font-weight: bold;
  font-family: 'Arial', sans-serif;
  font-size: 14px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

input {
  width: 100%;
  padding: 10px;
  border: 1px solid black;
  font-size: 16px;
  background: white;
  color: black;
  box-sizing: border-box;
  font-family: 'Arial', sans-serif;
}

input:focus {
  outline: none;
  border-color: #444444;
}

.btn-connexion {
  width: 100%;
  padding: 12px;
  background: black;
  color: white;
  border: none;
  font-size: 16px;
  letter-spacing: 2px;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.3s;
  font-family: 'Georgia', serif;
}

.btn-connexion:hover {
  background: white;
  color: black;
  border: 1px solid black;
}

.btn-connexion:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.lien {
  text-align: center;
  margin-top: 20px;
  font-family: 'Arial', sans-serif;
}

.lien a {
  color: black;
  text-decoration: underline;
}
</style>