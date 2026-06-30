<template>
  <button @click="basculerTheme" class="theme-toggle">
    {{ theme === 'dark' ? '☀️' : '🌙' }}
  </button>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const theme = ref('light');

onMounted(() => {
  const saved = localStorage.getItem('theme');
  if (saved) {
    theme.value = saved;
    appliquerTheme(saved);
  }
});

const basculerTheme = () => {
  const nouveauTheme = theme.value === 'light' ? 'dark' : 'light';
  theme.value = nouveauTheme;
  appliquerTheme(nouveauTheme);
  localStorage.setItem('theme', nouveauTheme);
};

const appliquerTheme = (theme) => {
  if (theme === 'dark') {
    document.documentElement.style.setProperty('--bg', '#1a1a1a');
    document.documentElement.style.setProperty('--text', '#ffffff');
    document.documentElement.style.setProperty('--border', '#444');
    document.documentElement.style.setProperty('--bg-card', '#2a2a2a');
    document.documentElement.style.setProperty('--bg-input', '#333');
  } else {
    document.documentElement.style.setProperty('--bg', '#ffffff');
    document.documentElement.style.setProperty('--text', '#000000');
    document.documentElement.style.setProperty('--border', '#ccc');
    document.documentElement.style.setProperty('--bg-card', '#ffffff');
    document.documentElement.style.setProperty('--bg-input', '#ffffff');
  }
};
</script>

<style scoped>
.theme-toggle {
  background: none;
  border: 1px solid black;
  padding: 6px 12px;
  cursor: pointer;
  font-size: 18px;
  transition: 0.3s;
}

.theme-toggle:hover {
  background: black;
  color: white;
}
</style>