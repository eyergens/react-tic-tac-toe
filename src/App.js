import {useState} from 'react';
import Board from "./Board";
import Move from "./Move"

export default function Game() {
  const [history, setHistory] = useState([Array(9).fill(null)]);
  const [currentMove, setCurrentMove] = useState(0);
  const [positionHistory, setPositionHistory] = useState([null]);
  const currentSquares = history[currentMove];
  const xIsNext = currentMove % 2 === 0;

  function handlePlay(nextSquares, index) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares];
    const nextPositionHistory = [...positionHistory.slice(0, currentMove + 1), index];
    setHistory(nextHistory);
    setPositionHistory(nextPositionHistory);
    setCurrentMove(nextHistory.length - 1);
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
  }

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay}/>
      </div>
      <div className="game-info">
        <ol>
          {history.map((squares, move) => (
            <Move key={move} move={move} currentMove={currentMove} positionHistory={positionHistory} jumpTo={jumpTo}/>
          ))}
        </ol>
      </div>
    </div>
  )
}