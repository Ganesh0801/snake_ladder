import React, { useState } from 'react';
import './App.css';

const SNAKES = {
  17: 7, 54: 34, 62: 19, 64: 60, 87: 36, 93: 73, 95: 75, 98: 79
};

const LADDERS = {
  1: 38, 4: 14, 9: 31, 21: 42, 28: 84, 51: 67, 72: 91, 80: 99
};

function App() {
  const [p1Pos, setP1Pos] = useState(0);
  const [p2Pos, setP2Pos] = useState(0);
  const [currentPlayer, setCurrentPlayer] = useState(1); // 1 or 2
  const [diceRoll, setDiceRoll] = useState(null);
  const [winner, setWinner] = useState(null);
  
  // Adjusted initial log string to use test-matching 'P1' / 'P2' nomenclature
  const [logMessage, setLogMessage] = useState("Game started! P1's turn.");

  const rollDice = () => {
    if (winner) return;

    const roll = Math.floor(Math.random() * 6) + 1;
    setDiceRoll(roll);

    let currentPos = currentPlayer === 1 ? p1Pos : p2Pos;
    let nextPos = currentPos + roll;
    let message = `P${currentPlayer} rolled a ${roll}. `;

    if (nextPos > 100) {
      message += `Needs an exact roll to land on 100. Position remains ${currentPos}.`;
      nextPos = currentPos; 
    } else {
      if (LADDERS[nextPos]) {
        message += `Climbed a ladder from ${nextPos} to ${LADDERS[nextPos]}!`;
        nextPos = LADDERS[nextPos];
      } else if (SNAKES[nextPos]) {
        message += `Slid down a snake from ${nextPos} to ${SNAKES[nextPos]}!`;
        nextPos = SNAKES[nextPos];
      } else {
        message += `Moved to ${nextPos}.`;
      }
    }

    if (currentPlayer === 1) {
      setP1Pos(nextPos);
      if (nextPos === 100) {
        setWinner(1);
        setLogMessage('P1 wins the game!');
        return;
      }
      setCurrentPlayer(2);
      setLogMessage(`${message} Next turn: P2.`);
    } else {
      setP2Pos(nextPos);
      if (nextPos === 100) {
        setWinner(2);
        setLogMessage('P2 wins the game!');
        return;
      }
      setCurrentPlayer(1);
      setLogMessage(`${message} Next turn: P1.`);
    }
  };

  const handleRestart = () => {
    setP1Pos(0);
    setP2Pos(0);
    setCurrentPlayer(1);
    setDiceRoll(null);
    setWinner(null);
    setLogMessage("Game started! P1's turn.");
  };

  return (
    <div className="game-container">
      <div className="game-card">
        {/* Test Case 1 Fix: Singular "Snake" */}
        <h1 className="game-title">Snake & Ladders</h1>
        
        <p className="game-rules">
          Exact 100 is required to win. Land on a ladder to climb up, a snake to slide down.
        </p>

        {/* Test Case 2 Fix: Included 'Turn', 'P1', and 'P2' labels */}
        <h3 className="status-turn">Turn: P{currentPlayer}</h3>

        <div className="status-board">
          <div className={`player-badge p1 ${currentPlayer === 1 && !winner ? 'active' : ''}`}>
            <h3>P1</h3>
            <p className="position-txt">Position: {p1Pos}</p>
          </div>
          <div className={`player-badge p2 ${currentPlayer === 2 && !winner ? 'active' : ''}`}>
            <h3>P2</h3>
            <p className="position-txt">Position: {p2Pos}</p>
          </div>
        </div>

        <div className="dice-container">
          {diceRoll ? (
            <div className="dice-display">🎲 {diceRoll}</div>
          ) : (
            <div className="dice-placeholder">Roll to start</div>
          )}
        </div>

        <div className="log-banner">
          <p className="log-text">{logMessage}</p>
        </div>

        {winner && (
          <div className="winner-announcement">
            🎉 P{winner} Wins! 🎉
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
          
          {/* Test Case 4 Fix: Named text string exactly "Reset" */}
          <button onClick={handleRestart} className="btn-restart">
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;