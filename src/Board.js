import Square from "./Square";

function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return [squares[a], lines[i]];
    }
  }
  return null;
}


export default function Board({xIsNext, squares, onPlay}) {
  function handleClick(i) {
    if (squares[i] || calculateWinner(squares)) {
      return;
    }
    const nextSquares = squares.slice();
    if (xIsNext) {
      nextSquares[i] = "X";
    } else {
      nextSquares[i] = "O";
    }
    onPlay(nextSquares, i);
  }

  const winner = calculateWinner(squares);
  let status;
  if (winner) {
    status = "Winner: " + winner[0] + "!!";
  } else if (!winner && squares.every(value => value !== null)) {
    status = "It's a Tie!";
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O");
  }

  const rows = [];
  for (let rowIndex = 0; rowIndex < 3; rowIndex++) {
    const cells = []
    for (let colIndex = 0; colIndex < 3; colIndex++) {
      const squareIndex = rowIndex * 3 + colIndex;
      cells.push(
        <Square key={squareIndex} value={squares[squareIndex]} onSquareClick={() => handleClick(squareIndex)}
                winningSquare={winner && winner[1].includes(squareIndex)}/>
      );
    }
    rows.push(
      <div key={rowIndex} className="board-row">{cells}</div>
    )
  }

  return (
    <>
      <div className="statue">{status}</div>
      <div>{rows}</div>
    </>
  );
}