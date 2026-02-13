import type { Game } from "boardgame.io";
import { ActionTiles } from "./data/ActionTiles";
import { ObjectiveTiles } from "./data/ObjectiveTiles";
import { ScoringTiles } from "./data/ScoringTiles";
import { Tiles } from "./data/Tiles";

export const SetupGame: Game[`setup`] = ({ ctx, random }) => {
    const resetCounter = 1;
    const topDeckCounter = 0;
    const discardCards: [] = [];
    const topDeckCard = null;
    const currentCardId = null;
    const objectiveTilesNumber = 5;
    const objectiveTiles = random.Shuffle(ObjectiveTiles).splice(0, (objectiveTilesNumber ?? ObjectiveTiles.length));
    const actionTiles = [];
    for (let index = 0; index < ctx.numPlayers; index++) {
        actionTiles.push({
            left: random.Shuffle(ActionTiles),
            top: random.Shuffle(ActionTiles),
        });
    }
    const scoringTiles = [];
    const scoringTilesLeftData = random.Shuffle(ScoringTiles.filter(data => data.position === `Влево`));
    const scoringTilesTopData = random.Shuffle(ScoringTiles.filter(data => data.position === `Вверх`));
    for (let index = 0; index < ctx.numPlayers; index++) {
        scoringTiles.push({
            left: scoringTilesLeftData.splice(0, 4),
            top: scoringTilesTopData.splice(0, 4),
        });
    }
    const tiles = random.Shuffle(Tiles);
    const market = tiles.splice(0, 4);
    const cells = [];
    const penalty = [];
    for (let index = 0; index < ctx.numPlayers; index++) {
        cells.push(Array(16).fill(null));
        penalty[index] = 0;
    }
    const personalObjectiveTiles = [];
    const personalObjectiveTilesNumber = 5;
    for (let index = 0; index < ctx.numPlayers; index++) {
        personalObjectiveTiles[index] = random.Shuffle(ObjectiveTiles).splice(0, (personalObjectiveTilesNumber ?? 0));
    }
    const score = Array(ctx.numPlayers).fill(0);
    const scoringTilesMultiplier = 2;
    const penaltyMultiplier = 3;
    const scoringTilesSuccessBonusNumber = 0;
    const scoringTilesSuccessNumber = 0;
    const scoringTilesSuccessArray: [] = [];
    const actionMoveCard = null;
    const actionMoveDirection = null;
    return {
        actionMoveDirection,
        actionMoveCard,
        scoringTilesSuccessBonusNumber,
        scoringTilesSuccessNumber,
        scoringTilesSuccessArray,
        personalObjectiveTiles,
        discardCards,
        topDeckCounter,
        resetCounter,
        topDeckCard,
        objectiveTiles,
        actionTiles,
        scoringTiles,
        cells,
        currentCardId,
        tiles,
        market,
        score,
        penalty,
        scoringTilesMultiplier,
        penaltyMultiplier,
    };
};
