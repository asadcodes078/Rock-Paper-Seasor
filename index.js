
  const emojis = { rock: '✊', paper: '✋', scissors: '✌️' };
  let youScore = 0, cpuScore = 0;

  function beats(a, b) {
    return (a === 'rock' && b === 'scissors') ||
           (a === 'paper' && b === 'rock') ||
           (a === 'scissors' && b === 'paper');
  }

  function play(choice) {
    const options = ['rock', 'paper', 'scissors'];
    const cpuChoice = options[Math.floor(Math.random() * 3)];

    document.getElementById('you-icon').textContent = emojis[choice];
    document.getElementById('cpu-icon').textContent = emojis[cpuChoice];

    let outcome;
    if (choice === cpuChoice) {
      outcome = "It's a tie — both picked " + choice;
    } else if (beats(choice, cpuChoice)) {
      youScore++;
      outcome = capitalize(choice) + ' beats ' + cpuChoice + ' — you win!';
    } else {
      cpuScore++;
      outcome = capitalize(cpuChoice) + ' beats ' + choice + ' — computer wins';
    }

    document.getElementById('result-text').textContent = outcome;
    document.getElementById('you-score').textContent = youScore;
    document.getElementById('cpu-score').textContent = cpuScore;
  }

  function capitalize(word) {
    return word.charAt(0).toUpperCase() + word.slice(1);
  }

  document.querySelectorAll('[data-choice]').forEach(btn => {
    btn.addEventListener('click', () => play(btn.getAttribute('data-choice')));
  });

  document.getElementById('reset-btn').addEventListener('click', () => {
    youScore = 0;
    cpuScore = 0;
    document.getElementById('you-score').textContent = '0';
    document.getElementById('cpu-score').textContent = '0';
    document.getElementById('result-text').textContent = 'Pick your move';
    document.getElementById('you-icon').textContent = '🧑';
    document.getElementById('cpu-icon').textContent = '💻';
  });
