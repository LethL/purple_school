const buttonContainer = document.getElementById('buttonContainer');
const counterElement = document.getElementById('counter');

let totalClicks = 0;
const buttons = [];

function updateCounter() {
  counterElement.textContent = `Нажатий: ${totalClicks}`;
}

function resetButtons(exceptButton) {
  buttons.forEach((button) => {
    button.textContent = button === exceptButton ? 'Нажата!' : 'Нажми меня';
  });
}

for (let i = 0; i < 5; i += 1) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Нажми меня';

  button.addEventListener('click', () => {
    totalClicks += 1;
    updateCounter();
    resetButtons(button);
  });

  buttons.push(button);
  buttonContainer.appendChild(button);
}

updateCounter();
