import React, { useState } from 'react';
import './App.css';

// Define Snakes and Ladders mapping according to standard rules
const SNAKES = {
  17: 7,
  54: 34,
  62: 19,
  64: 60,
  87: 36,
  93: 73,
  95: 75,
  98: 79
};

const LADDERS = {
  1: 38,
  4: 14,
  9: 31,
  21: 42,
  28: 84,
  51: 67,
  72: 91,
  80: 99
};

function App() {
  const [p1Pos, setP1Pos] = useState(0); // Player 1 position (0 means off the board)
  const [p2Pos, setP2Pos] = useState(0); // Player 2 position
  const [currentPlayer, setCurrentPlayer] = useState(1); // 1 or 2
  const [diceRoll, setDiceRoll] = useState(null);
  const [winner, setWinner] = useState(null);
  const [logMessage, setLogMessage] = useState('Game started! Player 1\'s turn.');

  const rollDice = () => {
    if (winner) return;

    // Generate random roll between 1 and 6
    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceRoll(roll);

    let currentPos = currentPlayer === 1 ? p1Pos : p2Pos;
    let nextPos = currentPos + roll;
    let message = `Player ${currentPlayer} rolled a ${roll}. `;

    // Exact 100 check rule configuration
    if (nextPos > 100) {
      message += `Needs an exact roll to land on 100. Position remains ${currentPos}.`;
      nextPos = currentPos; 
    } else {
      // Check for Ladders
      if (LADDERS[nextPos]) {
        message += `Climbed a ladder from ${nextPos} to ${LADDERS[nextPos]}!`;
        nextPos = LADDERS[nextPos];
      } 
      // Check for Snakes
      else if (SNAKES[nextPos]) {
        message += `Slid down a snake from ${nextPos} to ${SNAKES[nextPos]}!`;
        nextPos = SNAKES[nextPos];
      } else {
        message += `Moved to ${nextPos}.`;
      }
    }

    // Save state changes based on turn context
    if (currentPlayer === 1) {
      setP1Pos(nextPos);
      if (nextPos === 100) {
        setWinner(1);
        setLogMessage('Player 1 wins the game!');
        return;
      }
      setCurrentPlayer(2);
      setLogMessage(`${message} Next turn: Player 2.`);
    } else {
      setP2Pos(nextPos);
      if (nextPos === 100) {
        setWinner(2);
        setLogMessage('Player 2 wins the game!');
        return;
      }
      setCurrentPlayer(1);
      setLogMessage(`${message} Next turn: Player 1.`);
    }
  };

  const handleRestart = () => {
    setP1Pos(0);
    setP2Pos(0);
    setCurrentPlayer(1);
    setDiceRoll(null);
    setWinner(null);
    setLogMessage("Game started! Player 1's turn.");
  };

  return (
    <div className="game-container">
      <div className="game-card">
        <h1 className="game-title">Snakes & Ladders</h1>
        
        {/* Rules subhead layout text panel */}
        <p className="game-rules">
          Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
        </p>

        {/* Dashboard showing current operational status tracks */}
        <div className="status-board">
          <div className={`player-badge p1 ${currentPlayer === 1 && !winner ? 'active' : ''}`}>
            <h3>Player 1</h3>
            <p className="position-txt">Position: {p1Pos}</p>
          </div>
          <div className={`player-badge p2 ${currentPlayer === 2 && !winner ? 'active' : ''}`}>
            <h3>Player 2</h3>
            <p className="position-txt">Position: {p2Pos}</p>
          </div>
        </div>

        {/* Dynamic Action Dice Indicator Display Box */}
        <div className="dice-container">
          {diceRoll ? (
            <div className="dice-display">🎲 {diceRoll}</div>
          ) : (
            <div className="dice-placeholder">Roll to start</div>
          )}
        </div>

        {/* Announcement Message logs text wrapper block */}
        <div className="log-banner">
          <p className="log-text">{logMessage}</p>
        </div>

        {winner && (
          <div className="winner-announcement">
            🎉 Player {winner} Wins! 🎉
          </div>
        )}

        <div className="action-buttons">
          <button 
            onClick={rollDice} 
            disabled={!!winner} 
            className="btn-roll"
          >
            Roll Dice
          </button>
          <button onClick={handleRestart} className="btn-restart">
            Restart Game
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;