 const spinButton = document.getElementById('spinButton');
    const resultDiv = document.getElementById('result');

    spinButton.addEventListener('click', () => {
      const prizes = ['Car', 'Vacation', 'TV', 'Gift Card', 'Nothing'];
      const randomIndex = Math.floor(Math.random() * prizes.length);
      const prize = prizes[randomIndex];
      resultDiv.textContent = `Congratulations! You won: ${prize}`;
    });