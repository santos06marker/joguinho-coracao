const messages = [
  "Você é incrível!",
  "Pensei em você agora 💭",
  "Seu sorriso ilumina meu dia ☀️",
  "Cada clique é um pensamento carinhoso ❤️",
  "Quero te ver feliz sempre!",
  "Você merece todo o amor do mundo 💕",
  "Só de você estar aqui, já alegra meu coração!",
  "Você é minha inspiração diária 🌟",
  "Seus olhos são estrelas brilhantes ✨",
  "Não esqueça: você é muito especial!"
];

const heartButton = document.getElementById('heartButton');
const messageDiv = document.getElementById('message');
const counterDiv = document.getElementById('counter');
const finalMessageDiv = document.getElementById('finalMessage');

let count = 0;
const maxCount = 10;

heartButton.addEventListener('click', () => {
  if (count < maxCount) {
    messageDiv.textContent = messages[count];
    count++;
    counterDiv.textContent = `Corações coletados: ${count} / ${maxCount}`;

    if (count === maxCount) {
      finalMessageDiv.textContent = "Você conquistou meu coração! 💖😊";
      heartButton.disabled = true;
      heartButton.style.cursor = 'default';
      heartButton.style.opacity = '0.6';
    }
  }
});
