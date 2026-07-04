# Number Guessing Game

A simple browser-based number guessing game built with HTML, CSS, and JavaScript. The game picks a random number between 1 and 100, and the player has 10 attempts to guess it correctly, with feedback after each guess.

## Live Demo

[Play the game here](#) <!-- Replace # with your GitHub Pages link, e.g. https://YOUR-USERNAME.github.io/number-guessing-game/ -->

## Features

- Random number generation between 1 and 100
- Limited attempts (10 per game)
- Real-time feedback after each guess (too high, too low, correct)
- Attempt counter that updates as the game progresses
- Score display showing the number of attempts used to win
- Game over message revealing the correct number if all attempts are used
- New Game button to reset and start a fresh round without reloading the page
- Input locks automatically once the game ends (win or loss)
- Responsive input field that also accepts the Enter key to submit a guess

## Tech Stack

- HTML5
- CSS3
- JavaScript (Vanilla, no frameworks or libraries)
- Font Awesome (for icons)

## Project Structure

```
number-guessing-game/
├── index.html      # Main HTML structure
├── style.css       # Styling for layout, colors, and design
├── script.js       # Game logic and event handling
└── README.md       # Project documentation
```

## How to Run Locally

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/number-guessing-game.git
   ```
2. Navigate into the project folder:
   ```bash
   cd number-guessing-game
   ```
3. Open `index.html` in your browser. No build tools, servers, or dependencies are required.

## How to Play

1. A random number between 1 and 100 is picked when the page loads.
2. Enter a guess in the input field and click the Guess button, or press Enter.
3. The game tells you if your guess is too high or too low.
4. Keep guessing until you find the correct number or run out of attempts.
5. Click New Game to reset the board and play again with a new number.

## Known Limitations

- Best score and attempt history are not saved between page refreshes since the game does not currently use any storage (such as `localStorage`) or backend. All progress resets on reload.
- The score shown after a win reflects the number of attempts used in that round, not a persistent all-time best score.

## Possible Future Improvements

- Persist best score across sessions using `localStorage`
- Add difficulty levels with different number ranges or attempt limits
- Add sound effects or animations for correct and incorrect guesses
- Add a hint system (e.g. "getting warmer")

## License

This project is open source and available for personal or educational use.
