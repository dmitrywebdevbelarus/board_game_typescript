import type { Game } from "boardgame.io";
import { SetupGame } from "./GameSetup";
import { OnGameEnd, OnTurnEnd } from "./hooks/Hooks";
import { ActionTileMoveCard, ChooseMarketCard, EndGameScoringActivatedCard, GetPenalty, GetTopDeckCard, PersonalObjectiveActivated, PlaceTopDeckCard, ResetMarket } from "./moves/Moves";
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
                    GetPenalty,
                },
            },
            personalObjectiveActivated: {
                moves: {
                    PersonalObjectiveActivated,
                    GetPenalty,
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
                    GetPenalty,
                },
            },
            allDirectionMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            thisDirectionMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            diagDirectionMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            ortagDirectionMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            anyPointMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            swapCardsMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
            jumpThroughMove: {
                moves: {
                    ActionTileMoveCard,
                    GetPenalty,
                },
            },
        },
        onEnd: OnTurnEnd,
    },
    endIf: ({ ctx }) => ctx.turn === (ctx.numPlayers * 16 + 1),
    onEnd: OnGameEnd,
    // ai: {
    //     enumerate: (G, ctx) => {
    //         let moves = [];
    //         return moves;
    //     },
    // },
};
