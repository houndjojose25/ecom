<template>
  <button @click="$router.go(-1)" class="btn-retour">
    <svg class="icone-fleche" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
    <span>Retour</span>
  </button>
</template>

<style scoped>
.btn-retour {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: white;
  color: black;
  border: 1.5px solid black;
  padding: 9px 20px;
  cursor: pointer;
  font-size: 13px;
  margin: 15px 0 10px 0;
  font-family: 'Arial', sans-serif;
  letter-spacing: 1.2px;
  text-transform: uppercase;
  border-radius: 2px;
  transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.25s ease, color 0.25s ease;
}

.icone-fleche {
  width: 14px;
  height: 14px;
  flex-shrink: 0;
  transition: transform 0.25s ease;
}

.btn-retour:hover {
  background: black;
  color: white;
  box-shadow: 3px 3px 0px #ccc;
  transform: translate(-1px, -1px);
}

.btn-retour:hover .icone-fleche {
  transform: translateX(-3px);
}

.btn-retour:active {
  transform: translate(0, 0);
  box-shadow: none;
}

.btn-retour:focus-visible {
  outline: 2px solid black;
  outline-offset: 2px;
}
</style>