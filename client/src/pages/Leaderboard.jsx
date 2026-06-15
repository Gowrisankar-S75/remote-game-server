import { useEffect, useState } from "react";

function Leaderboard() {
  const [players, setPlayers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/leaderboard")
      .then((res) => res.json())
      .then((data) => setPlayers(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg p-6">
        <h1 className="text-4xl font-bold text-center mb-6">
          🏆 Leaderboard
        </h1>

        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-indigo-600 text-white">
              <th className="p-3">Rank</th>
              <th className="p-3">Player</th>
              <th className="p-3">Wins</th>
              <th className="p-3">Losses</th>
              <th className="p-3">Draws</th>
              <th className="p-3">Games</th>
            </tr>
          </thead>

          <tbody>
            {players.map((player, index) => (
              <tr
                key={player.name}
                className="text-center border-b"
              >
                <td className="p-3 font-bold">
                  {index + 1}
                </td>

                <td className="p-3">
                  {player.name}
                </td>

                <td className="p-3 text-green-600 font-semibold">
                  {player.wins}
                </td>

                <td className="p-3 text-red-600 font-semibold">
                  {player.losses}
                </td>

                <td className="p-3 text-yellow-600 font-semibold">
                  {player.draws}
                </td>

                <td className="p-3">
                  {player.gamesPlayed}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Leaderboard;