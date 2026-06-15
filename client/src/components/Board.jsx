import Square from "./Square";

function Board({ board, onMove }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {board.map((cell, index) => (
        <Square
          key={index}
          value={cell}
          onClick={() => onMove(index)}
        />
      ))}
      
    </div>
  );
}

export default Board;