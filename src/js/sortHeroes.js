// src/js/sortHeroes.js
export default function sortHeroes(heroes) {
  return [...heroes].sort((a, b) => b.health - a.health);
}