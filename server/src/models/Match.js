const mongoose = require("mongoose");

const matchSchema = new mongoose.Schema(
  {
    roomId: {
      type: String,
      required: true,
    },

    players: [
      {
        userId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },
        name: String,
        symbol: String,
      },
    ],

    winner: {
      type: String,
      default: null,
    },

    board: {
      type: [String],
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Match",
  matchSchema
);