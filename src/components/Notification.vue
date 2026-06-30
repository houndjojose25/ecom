<template>
  <Transition name="slide">
    <div v-if="visible" class="notification">
      <span class="icone">✅</span>
      <span class="message">{{ message }}</span>
      <button @click="fermer" class="btn-fermer">✕</button>
    </div>
  </Transition>
</template>

<script setup>
import { ref, watch } from 'vue';

const props = defineProps({
  message: {
    type: String,
    default: 'Ajouté au panier !'
  },
  show: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close']);

const visible = ref(false);

watch(() => props.show, (nouvelleValeur) => {
  if (nouvelleValeur) {
    visible.value = true;
    setTimeout(() => {
      visible.value = false;
      emit('close');
    }, 2500);
  }
});

const fermer = () => {
  visible.value = false;
  emit('close');
};
</script>

<style scoped>
.notification {
  position: fixed;
  bottom: 30px;
  right: 30px;
  background: black;
  color: white;
  padding: 16px 24px;
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: 'Arial', sans-serif;
  font-size: 15px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.2);
  border: 1px solid #333;
}

.icone {
  font-size: 20px;
}

.message {
  font-weight: 500;
}

.btn-fermer {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
  opacity: 0.6;
  transition: 0.3s;
  padding: 0 0 0 10px;
}

.btn-fermer:hover {
  opacity: 1;
}

.slide-enter-active,
.slide-leave-active {
  transition: transform 0.4s ease, opacity 0.4s ease;
}

.slide-enter-from,
.slide-leave-to {
  transform: translateY(100px);
  opacity: 0;
}

@media (max-width: 480px) {
  .notification {
    bottom: 20px;
    right: 20px;
    left: 20px;
    padding: 14px 18px;
    font-size: 14px;
  }
}
</style>