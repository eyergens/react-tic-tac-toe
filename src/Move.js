export default function Move({move, currentMove, positionHistory, jumpTo}) {
  let description;
  if (currentMove === move) {
    description = 'You are at move #' + move;
  } else if (move > 0) {
    description = 'Go to move #' + move;
  } else {
    description = 'Go to game start';
  }

  if (positionHistory[move] != null) {
    description += ' (' + Math.floor(positionHistory[move] / 3) + ',' + (positionHistory[move] % 3) + ')';
  }

  return (
    <li>
      {
        currentMove === move ? (
          <span>{description}</span>
        ) : (
          <button onClick={() => jumpTo(move)}>{description}</button>
        )
      }
    </li>
  );
}