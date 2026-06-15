function Square({ value, onClick }) {
  return (
    <button
      onClick={onClick}
      className="
        w-24 h-24
        bg-white
        border-2 border-gray-300
        rounded-xl
        shadow-md
        text-4xl font-bold
        hover:bg-gray-100
        transition-all
        duration-200
      "
    >
      {value}
    </button>
    
  );
}

export default Square;