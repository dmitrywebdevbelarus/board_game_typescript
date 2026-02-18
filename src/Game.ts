import type { Game } from "boardgame.io";
import { SetupGame } from "./GameSetup";
import { OnGameEnd, OnTurnEnd } from "./hooks/Hooks";
import {
  ActionTileMoveCard,
  AddObjective,
  ChooseMarketCard,
  DenyAction,
  EndGameScoringActivatedCard,
  GetPenalty,
  GetRandomDiscardCard,
  GetTopDeckCard,
  MinusPenalty,
  OpenDiscardCards,
  PersonalObjectiveActivated,
  PlaceTopDeckCard,
  RepeatBoardCard,
  RepeatChosenDiscardCard,
  RepeatMarketCard,
  RepeatRandomDiscardCard,
  RepeatTopDeckCard,
  ResetMarket,
  SwapChosenDiscard,
  SwapMarket,
  SwapObjective,
  SwapRandomDiscard,
  SwapScoringTiles,
  SwapTopDeck,
} from "./moves/Moves";
import type { MyGameState } from "./types/Types";

export const BoardGame: Game<MyGameState> = {
  setup: SetupGame,
  turn: {
    activePlayers: { currentPlayer: `chooseMarketCard` },
    stages: {
      chooseMarketCard: {
        moves: {
          GetTopDeckCard,
          ResetMarket,
          ChooseMarketCard,
        },
      },
      endGameScoringActivatedCard: {
        moves: {
          EndGameScoringActivatedCard,
          DenyAction,
        },
      },
      personalObjectiveActivated: {
        moves: {
          PersonalObjectiveActivated,
          DenyAction,
        },
      },
      placeTopDeckCard: {
        moves: {
          PlaceTopDeckCard,
        },
      },
      actionTileMoveCard: {
        moves: {
          ActionTileMoveCard,
          GetPenalty,
        },
      },
      additionalMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      allDirectionMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      thisDirectionMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      diagDirectionMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      ortogDirectionMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      anyPointMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      swapCardsMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      jumpThroughMove: {
        moves: {
          ActionTileMoveCard,
          DenyAction,
        },
      },
      minusPenalty: {
        moves: {
          MinusPenalty,
          DenyAction,
        },
      },
      addObjective: {
        moves: {
          AddObjective,
          DenyAction,
        },
      },
      swapObjective: {
        moves: {
          SwapObjective,
          DenyAction,
        },
      },
      swapMarket: {
        moves: {
          SwapMarket,
          DenyAction,
        },
      },
      repeatBoardCard: {
        moves: {
          RepeatBoardCard,
          DenyAction,
        },
      },
      repeatMarketCard: {
        moves: {
          RepeatMarketCard,
          DenyAction,
        },
      },
      swapRandomDiscard: {
        moves: {
          SwapRandomDiscard,
          DenyAction,
        },
      },
      swapTopDeck: {
        moves: {
          SwapTopDeck,
          DenyAction,
        },
      },
      repeatTopDeckCard: {
        moves: {
          GetTopDeckCard,
          RepeatTopDeckCard,
          DenyAction,
        },
      },
      repeatRandomDiscardCard: {
        moves: {
          GetRandomDiscardCard,
          RepeatRandomDiscardCard,
          DenyAction,
        },
      },
      repeatChosenDiscardCard: {
        moves: {
          OpenDiscardCards,
          RepeatChosenDiscardCard,
          DenyAction,
        },
      },
      swapChosenDiscard: {
        moves: {
          OpenDiscardCards,
          SwapChosenDiscard,
          DenyAction,
        },
      },
      swapScoringTiles: {
        moves: {
          SwapScoringTiles,
          DenyAction,
        },
      },
    },
    onEnd: OnTurnEnd,
  },
  endIf: ({ ctx }) => ctx.turn === ctx.numPlayers * 16 + 1,
  onEnd: OnGameEnd,
  // ai: {
  //     enumerate: (G, ctx) => {
  //         let moves = [];
  //         return moves;
  //     },
  // },
};
