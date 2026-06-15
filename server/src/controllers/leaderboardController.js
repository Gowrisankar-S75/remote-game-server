const Match = require("../models/Match");

async function getLeaderboard(req, res) {
  try {
    const matches = await Match.find();

    const leaderboard = {};

    matches.forEach((match) => {
      match.players.forEach((player) => {
        const name = player.name;

        if (!leaderboard[name]) {
          leaderboard[name] = {
            name,
            wins: 0,
            losses: 0,
            draws: 0,
            gamesPlayed: 0,
          };
        }

        leaderboard[name].gamesPlayed++;

        if (match.winner === "DRAW") {
          leaderboard[name].draws++;
        } else if (match.winner === player.symbol) {
          leaderboard[name].wins++;
        } else {
          leaderboard[name].losses++;
        }
      });
    });

    const result = Object.values(leaderboard).sort(
      (a, b) => b.wins - a.wins
    );

    res.json(result);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  getLeaderboard,
};