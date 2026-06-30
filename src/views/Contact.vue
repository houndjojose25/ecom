<template>
  <div class="page-contact">
    <BoutonRetour />
    
    <div class="container">
      <h1>Contactez-nous</h1>
      <div class="hero-ligne"></div>
      
      <div class="contenu">
        <!-- INFOS -->
        <div class="infos-contact">
          <div class="info">
            <span>📧</span>
            <div>
              <h4>Email</h4>
              <p>contact@monshop.com</p>
            </div>
          </div>
          <div class="info">
            <span>📞</span>
            <div>
              <h4>Téléphone</h4>
              <p>+229 01 23 45 67</p>
            </div>
          </div>
          <div class="info">
            <span>📍</span>
            <div>
              <h4>Adresse</h4>
              <p>Cotonou, Bénin</p>
            </div>
          </div>
          <div class="info">
            <span>🕐</span>
            <div>
              <h4>Horaires</h4>
              <p>Lun-Sam : 8h - 20h</p>
            </div>
          </div>
        </div>

        <!-- FORMULAIRE -->
        <form @submit.prevent="envoyerMessage" class="form-contact">
          <div class="form-group">
            <label for="nom">Nom complet</label>
            <input id="nom" v-model="nom" type="text" placeholder="Votre nom" required />
          </div>
          
          <div class="form-group">
            <label for="email">Email</label>
            <input id="email" v-model="email" type="email" placeholder="votre@email.com" required />
          </div>
          
          <div class="form-group">
            <label for="sujet">Sujet</label>
            <input id="sujet" v-model="sujet" type="text" placeholder="Sujet de votre message" required />
          </div>
          
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" v-model="message" rows="5" placeholder="Votre message..." required></textarea>
          </div>
          
          <button type="submit" class="btn-envoyer" :disabled="envoi">
            {{ envoi ? 'Envoi en cours...' : 'Envoyer le message' }}
          </button>
          
          <p v-if="success" class="success">✅ Message envoyé avec succès !</p>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import BoutonRetour from '@/components/BoutonRetour.vue';

const nom = ref('');
const email = ref('');
const sujet = ref('');
const message = ref('');
const envoi = ref(false);
const success = ref(false);

const envoyerMessage = () => {
  envoi.value = true;
  success.value = false;
  
  // Simulation d'envoi
  setTimeout(() => {
    envoi.value = false;
    success.value = true;
    
    // Réinitialiser le formulaire
    nom.value = '';
    email.value = '';
    sujet.value = '';
    message.value = '';
    
    // Cacher le message après 3 secondes
    setTimeout(() => {
      success.value = false;
    }, 3000);
  }, 800);
};
</script>

<style scoped>
.page-contact {
  font-family: 'Arial', sans-serif;
  background: white;
  color: black;
}

.container {
  max-width: 700px;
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

/* ===== INFOS ===== */
.infos-contact {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
  margin-bottom: 40px;
}

.info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 15px;
  border: 1px solid #e0e0e0;
}

.info span {
  font-size: 24px;
}

.info h4 {
  font-size: 13px;
  font-weight: 600;
  margin: 0 0 2px 0;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.info p {
  font-size: 14px;
  margin: 0;
  color: #555;
}

/* ===== FORMULAIRE ===== */
.form-contact {
  border: 1px solid black;
  padding: 30px;
}

.form-group {
  margin-bottom: 18px;
}

label {
  display: block;
  font-size: 13px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-bottom: 5px;
}

input, textarea {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #ccc;
  font-size: 15px;
  font-family: 'Arial', sans-serif;
  box-sizing: border-box;
  transition: 0.3s;
  background: white;
  color: black;
}

input:focus, textarea:focus {
  border-color: black;
  outline: none;
}

textarea {
  resize: vertical;
}

.btn-envoyer {
  width: 100%;
  background: black;
  color: white;
  border: none;
  padding: 14px 0;
  font-size: 15px;
  letter-spacing: 1px;
  text-transform: uppercase;
  cursor: pointer;
  transition: 0.3s;
  font-weight: 600;
}

.btn-envoyer:hover:not(:disabled) {
  background: #333;
}

.btn-envoyer:disabled {
  background: #999;
  cursor: not-allowed;
}

.success {
  text-align: center;
  margin-top: 15px;
  font-weight: 600;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .infos-contact {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 480px) {
  .infos-contact {
    grid-template-columns: 1fr;
  }

  .form-contact {
    padding: 20px;
  }
}
</style>