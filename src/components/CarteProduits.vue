<template>
  <div class="carte-produit">
    <div class="image">{{ produit.image }}</div>
    <h3>{{ produit.nom }}</h3>
    <p class="description">{{ produit.description }}</p>
    <p class="prix">{{ produit.prix }} €</p>
    <button @click="ajouterAuPanier" class="btn-ajouter">
      Ajouter au panier
    </button>
  </div>
</template>

<script setup>
const props = defineProps({
  produit: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['ajouter-au-panier']);

const ajouterAuPanier = () => {
  emit('ajouter-au-panier', props.produit);
};
</script>

<style scoped>
.carte-produit {
  border: 1px solid black;
  padding: 20px;
  text-align: center;
  background: white;
  font-family: 'Georgia', serif;
  transition: 0.3s;
}

.carte-produit:hover {
  background: black;
  color: white;
}

.carte-produit:hover h3,
.carte-produit:hover .prix,
.carte-produit:hover .description {
  color: white;
}

.image {
  font-size: 48px;
  margin-bottom: 10px;
}

.carte-produit h3 {
  font-size: 18px;
  letter-spacing: 1px;
  margin: 10px 0 5px 0;
  font-weight: normal;
}

.description {
  font-size: 14px;
  font-family: 'Arial', sans-serif;
  opacity: 0.8;
  margin: 5px 0 10px 0;
}

.prix {
  font-size: 22px;
  font-weight: bold;
  margin: 10px 0 15px 0;
}

.btn-ajouter {
  background: white;
  color: black;
  border: 1px solid black;
  padding: 10px 16px;
  cursor: pointer;
  font-size: 14px;
  width: 100%;
  font-family: 'Georgia', serif;
  letter-spacing: 1px;
  transition: 0.3s;
}

.carte-produit:hover .btn-ajouter {
  background: white;
  color: black;
}

.btn-ajouter:hover {
  background: black;
  color: white;
}
</style>