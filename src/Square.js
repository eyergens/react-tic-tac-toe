export default function Square({value, onSquareClick, winningSquare}) {
  return <button className={`square ${winningSquare ? "winner" : ""}`} onClick={onSquareClick}>{value}</button>;
}
