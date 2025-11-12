  function rollDice() {
      const dice1 = document.getElementById("dice1");
      const dice2 = document.getElementById("dice2");
      const result = document.getElementById("result");

      // Add rolling animation
      dice1.classList.add("rolling");
      dice2.classList.add("rolling");

      result.textContent = "Rolling... 🎲";

      setTimeout(() => {
        dice1.classList.remove("rolling");
        dice2.classList.remove("rolling");

        // Random numbers 1-6
        const random1 = Math.floor(Math.random() * 6) + 1;
        const random2 = Math.floor(Math.random() * 6) + 1;

        // Update dice images (make sure your images folder has dice1.png to dice6.png)
        dice1.src = `images/dice${random1}.png`;
        dice2.src = `images/dice${random2}.png`;


        // Show winner
        if (random1 > random2) {
          result.textContent = "🏆 Player 1 Wins!";
        } else if (random2 > random1) {
          result.textContent = "🏆 Player 2 Wins!";
        } else {
          result.textContent = "😄 It's a Tie!";
        }
      }, 1000);
    }