import type { FnContext, MoveFn } from "boardgame.io";
import { INVALID_MOVE } from "boardgame.io/core";
import {
  CheckIfStartScoringTilesIsDone,
  CheckIsItFirstOrLastTurnActions,
} from "../hooks/Hooks";
import type { cardId, MyGameState, tile } from "../types/Types";

export const SwapRandomDiscard: MoveFn<MyGameState> = (
  { G, ctx, playerID, events, random },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId] === null) {
    return INVALID_MOVE;
  }
  if (G.currentCardId === cellId) {
    return INVALID_MOVE;
  }
  if (G.discardCards.length > 0) {
    G.discardCards = random.Shuffle(G.discardCards);
    const card = G.cells[Number(playerID)][cellId];
    G.cells[Number(playerID)][cellId] = G.discardCards.splice(0, 1)[0];
    G.discardCards.push(card!);
  }
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const SwapChosenDiscard: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
  cellId,
  discardId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId] === null) {
    return INVALID_MOVE;
  }
  if (G.discardCards[discardId] === null) {
    return INVALID_MOVE;
  }
  if (G.currentCardId === cellId) {
    return INVALID_MOVE;
  }
  if (G.discardCards.length > 0) {
    const card = G.cells[Number(playerID)][cellId];
    G.cells[Number(playerID)][cellId] = G.discardCards.splice(discardId, 1)[0];
    G.discardCards.push(card!);
  }
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const SwapTopDeck: MoveFn<MyGameState> = (
  { G, ctx, playerID, events, random },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId] === null) {
    return INVALID_MOVE;
  }
  if (G.currentCardId === cellId) {
    return INVALID_MOVE;
  }
  const card = G.cells[Number(playerID)][cellId];
  if (G.tiles.length === 0) {
    G.tiles.push(...random.Shuffle(G.discardCards));
    G.discardCards = [];
  }
  G.cells[Number(playerID)][cellId] = G.tiles.splice(0, 1, card!)[0];
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const GetTopDeckCard: MoveFn<MyGameState> = (
  { G, ctx, playerID, events, random },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (
    ctx.activePlayers?.[ctx.currentPlayer] !== `repeatTopDeckCard` &&
    G.topDeckCounter !== 0
  ) {
    return INVALID_MOVE;
  }
  if (G.tiles.length === 0) {
    G.tiles.push(...random.Shuffle(G.discardCards));
    G.discardCards = [];
    G.topDeckCard = G.tiles.splice(0, 1)[0];
  } else {
    G.topDeckCard = G.tiles.splice(0, 1)[0];
  }
  if (ctx.activePlayers?.[ctx.currentPlayer] !== `repeatTopDeckCard`) {
    G.topDeckCounter = 1;
    events.setStage("placeTopDeckCard");
  }
};

export const GetRandomDiscardCard: MoveFn<MyGameState> = (
  { G, playerID, random },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.discardCards.length !== 0) {
    G.discardCards = random.Shuffle(G.discardCards);
    G.topDeckCard = G.discardCards.splice(0, 1)[0];
  }
};

export const PlaceTopDeckCard: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (cellId < 0 || cellId >= 16 * ctx.numPlayers) {
    return INVALID_MOVE;
  }
  const userCellId = cellId % 16;
  const playerIndex = Math.floor(cellId / 16);
  if (playerIndex !== Number(playerID)) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][userCellId] !== null) {
    return INVALID_MOVE;
  }
  const length = G.cells[Number(playerID)].filter(
    (cell) => cell !== null,
  ).length;
  if (length !== 0 && length !== 15) {
    switch (userCellId) {
      case 0:
        if (
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][1] !== null
        )
          break;
        return INVALID_MOVE;
      case 1:
        if (
          G.cells[Number(playerID)][0] !== null ||
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][2] !== null
        )
          break;
        return INVALID_MOVE;
      case 2:
        if (
          G.cells[Number(playerID)][1] !== null ||
          G.cells[Number(playerID)][6] !== null ||
          G.cells[Number(playerID)][3] !== null
        )
          break;
        return INVALID_MOVE;
      case 3:
        if (
          G.cells[Number(playerID)][7] !== null ||
          G.cells[Number(playerID)][2] !== null
        )
          break;
        return INVALID_MOVE;
      case 4:
        if (
          G.cells[Number(playerID)][0] !== null ||
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][5] !== null
        )
          break;
        return INVALID_MOVE;
      case 5:
        if (
          G.cells[Number(playerID)][1] !== null ||
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][6] !== null
        )
          break;
        return INVALID_MOVE;
      case 6:
        if (
          G.cells[Number(playerID)][2] !== null ||
          G.cells[Number(playerID)][10] !== null ||
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][7] !== null
        )
          break;
        return INVALID_MOVE;
      case 7:
        if (
          G.cells[Number(playerID)][3] !== null ||
          G.cells[Number(playerID)][11] !== null ||
          G.cells[Number(playerID)][6] !== null
        )
          break;
        return INVALID_MOVE;
      case 8:
        if (
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][12] !== null ||
          G.cells[Number(playerID)][9] !== null
        )
          break;
        return INVALID_MOVE;
      case 9:
        if (
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][13] !== null ||
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][10] !== null
        )
          break;
        return INVALID_MOVE;
      case 10:
        if (
          G.cells[Number(playerID)][6] !== null ||
          G.cells[Number(playerID)][14] !== null ||
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][11] !== null
        )
          break;
        return INVALID_MOVE;
      case 11:
        if (
          G.cells[Number(playerID)][7] !== null ||
          G.cells[Number(playerID)][15] !== null ||
          G.cells[Number(playerID)][10] !== null
        )
          break;
        return INVALID_MOVE;
      case 12:
        if (
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][13] !== null
        )
          break;
        return INVALID_MOVE;
      case 13:
        if (
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][12] !== null ||
          G.cells[Number(playerID)][14] !== null
        )
          break;
        return INVALID_MOVE;
      case 14:
        if (
          G.cells[Number(playerID)][10] !== null ||
          G.cells[Number(playerID)][13] !== null ||
          G.cells[Number(playerID)][15] !== null
        )
          break;
        return INVALID_MOVE;
      case 15:
        if (
          G.cells[Number(playerID)][11] !== null ||
          G.cells[Number(playerID)][14] !== null
        )
          break;
        return INVALID_MOVE;
      default:
        return INVALID_MOVE;
    }
  }
  G.currentCardId = userCellId as cardId;
  G.cells[Number(playerID)][userCellId] = G.topDeckCard;
  CheckIsItFirstOrLastTurnActions({ G, playerID, events }, length);
};

export const ChooseMarketCard: MoveFn<MyGameState> = (
  { G, playerID, events, random },
  playerId,
  marketId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  const userCellId = cellId - Math.floor(cellId / 16) * 16;
  if (
    Number(playerID) !== Math.floor(cellId / 16) ||
    G.cells[Number(playerID)][userCellId] !== null
  ) {
    return INVALID_MOVE;
  }
  const length = G.cells[Number(playerID)].filter(
    (cell) => cell !== null,
  ).length;
  if (length !== 0 && length !== 15) {
    switch (userCellId) {
      case 0:
        if (
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][1] !== null
        )
          break;
        console.log(`2`);
        return INVALID_MOVE;
      case 1:
        if (
          G.cells[Number(playerID)][0] !== null ||
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][2] !== null
        )
          break;
        return INVALID_MOVE;
      case 2:
        if (
          G.cells[Number(playerID)][1] !== null ||
          G.cells[Number(playerID)][6] !== null ||
          G.cells[Number(playerID)][3] !== null
        )
          break;
        return INVALID_MOVE;
      case 3:
        if (
          G.cells[Number(playerID)][7] !== null ||
          G.cells[Number(playerID)][2] !== null
        )
          break;
        return INVALID_MOVE;
      case 4:
        if (
          G.cells[Number(playerID)][0] !== null ||
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][5] !== null
        )
          break;
        return INVALID_MOVE;
      case 5:
        if (
          G.cells[Number(playerID)][1] !== null ||
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][6] !== null
        )
          break;
        return INVALID_MOVE;
      case 6:
        if (
          G.cells[Number(playerID)][2] !== null ||
          G.cells[Number(playerID)][10] !== null ||
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][7] !== null
        )
          break;
        return INVALID_MOVE;
      case 7:
        if (
          G.cells[Number(playerID)][3] !== null ||
          G.cells[Number(playerID)][11] !== null ||
          G.cells[Number(playerID)][6] !== null
        )
          break;
        return INVALID_MOVE;
      case 8:
        if (
          G.cells[Number(playerID)][4] !== null ||
          G.cells[Number(playerID)][12] !== null ||
          G.cells[Number(playerID)][9] !== null
        )
          break;
        return INVALID_MOVE;
      case 9:
        if (
          G.cells[Number(playerID)][5] !== null ||
          G.cells[Number(playerID)][13] !== null ||
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][10] !== null
        )
          break;
        return INVALID_MOVE;
      case 10:
        if (
          G.cells[Number(playerID)][6] !== null ||
          G.cells[Number(playerID)][14] !== null ||
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][11] !== null
        )
          break;
        return INVALID_MOVE;
      case 11:
        if (
          G.cells[Number(playerID)][7] !== null ||
          G.cells[Number(playerID)][15] !== null ||
          G.cells[Number(playerID)][10] !== null
        )
          break;
        return INVALID_MOVE;
      case 12:
        if (
          G.cells[Number(playerID)][8] !== null ||
          G.cells[Number(playerID)][13] !== null
        )
          break;
        return INVALID_MOVE;
      case 13:
        if (
          G.cells[Number(playerID)][9] !== null ||
          G.cells[Number(playerID)][12] !== null ||
          G.cells[Number(playerID)][14] !== null
        )
          break;
        return INVALID_MOVE;
      case 14:
        if (
          G.cells[Number(playerID)][10] !== null ||
          G.cells[Number(playerID)][13] !== null ||
          G.cells[Number(playerID)][15] !== null
        )
          break;
        return INVALID_MOVE;
      case 15:
        if (
          G.cells[Number(playerID)][11] !== null ||
          G.cells[Number(playerID)][14] !== null
        )
          break;
        return INVALID_MOVE;
      default:
        return INVALID_MOVE;
    }
  }
  G.currentCardId = userCellId as cardId;
  G.cells[Number(playerID)][userCellId] = G.market[marketId];
  ReplaceMarketCard({ G, random }, marketId);
  CheckIsItFirstOrLastTurnActions({ G, playerID, events }, length);
};

const ReplaceMarketCard = (
  { G, random }: { G: MyGameState; random: FnContext<MyGameState>["random"] },
  marketId: number,
) => {
  if (G.tiles.length === 0) {
    G.tiles.push(...random.Shuffle(G.discardCards));
    G.discardCards = [];
    G.market[marketId] = G.tiles.splice(0, 1)[0];
  } else {
    G.market[marketId] = G.tiles.splice(0, 1)[0];
  }
};

export const GetPenalty: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  G.penalty[Number(playerID)] += 1;
  UseCardAbility({ events }, G.cells[Number(playerID)][G.currentCardId!]!);
};

export const MinusPenalty: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.penalty[Number(playerID)] > 1) {
    G.penalty[Number(playerID)] -= 2;
  } else {
    G.penalty[Number(playerID)] = 0;
  }
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const AddObjective: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.allObjectiveTiles.length > 0) {
    G.personalObjectiveTiles[Number(playerID)].push(
      G.allObjectiveTiles.splice(0, 1)[0]!,
    );
  }
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const RepeatBoardCard: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId] === null) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId]?.isEndGameScoringActivated === true) {
    return INVALID_MOVE;
  }
  G.actionMoveCard = {
    card: G.cells[Number(playerID)][cellId]!,
    cardId: cellId,
  };
  UseCardAbility({ events }, G.actionMoveCard.card);
};

export const RepeatMarketCard: MoveFn<MyGameState> = (
  { G, playerID, events, random },
  playerId,
  marketId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.market[marketId] === null) {
    return INVALID_MOVE;
  }
  G.actionMoveCard = {
    card: G.market[marketId],
    cardId: marketId,
  };
  G.discardCards.push(G.market[marketId]);
  ReplaceMarketCard({ G, random }, marketId);
  UseCardAbility({ events }, G.actionMoveCard.card);
};

export const RepeatTopDeckCard: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  G.discardCards.push(G.topDeckCard!);
  UseCardAbility({ events }, G.topDeckCard!);
};

export const RepeatRandomDiscardCard: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  G.discardCards.push(G.topDeckCard!);
  UseCardAbility({ events }, G.topDeckCard!);
  G.topDeckCard = null;
};

export const OpenDiscardCards: MoveFn<MyGameState> = (
  { G, playerID },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  G.openDiscardCards = true;
};

export const RepeatChosenDiscardCard: MoveFn<MyGameState> = (
  { G, playerID, events, random },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.discardCards[cellId] === null) {
    return INVALID_MOVE;
  }
  UseCardAbility({ events }, G.discardCards[cellId]);
  G.discardCards = random.Shuffle(G.discardCards);
  G.openDiscardCards = false;
};

export const SwapMarket: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
  cellId,
  marketId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.currentCardId === cellId) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId] === null) {
    return INVALID_MOVE;
  }
  if (G.cells[Number(playerID)][cellId]?.isEndGameScoringActivated === true) {
    return INVALID_MOVE;
  }
  if (G.market[marketId] === null) {
    return INVALID_MOVE;
  }
  const cell = G.cells[Number(playerID)][cellId];
  G.cells[Number(playerID)][cellId] = G.market[marketId];
  G.market.splice(marketId, 1, cell!);
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const SwapObjective: MoveFn<MyGameState> = (
  { G, ctx, playerID, events, random },
  playerId,
  objectiveId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.allObjectiveTiles[objectiveId] === undefined) {
    return INVALID_MOVE;
  }
  if (G.allObjectiveTiles[objectiveId].personalObjectiveActivated === true) {
    return INVALID_MOVE;
  }
  if (G.allObjectiveTiles.length > 0) {
    G.personalObjectiveTiles[Number(playerID)].push(
      G.allObjectiveTiles.splice(0, 1)[0]!,
    );
  } else {
    G.discardObjectives = random.Shuffle(G.discardObjectives);
    G.personalObjectiveTiles[Number(playerID)].push(
      G.discardObjectives.splice(0, 1)[0]!,
    );
  }
  G.discardObjectives.push(
    G.personalObjectiveTiles[Number(playerID)].splice(objectiveId, 1)[0],
  );
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const DenyAction: MoveFn<MyGameState> = (
  { G, ctx, playerID, events },
  playerId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (
    ctx.activePlayers?.[ctx.currentPlayer] === `endGameScoringActivatedCard`
  ) {
    G.scoringTilesSuccessNumber--;
  } else if (
    ctx.activePlayers?.[ctx.currentPlayer] === `personalObjectiveActivated`
  ) {
    G.scoringTilesSuccessBonusNumber--;
  }
  CheckIfStartScoringTilesIsDone({ G, ctx, events });
};

export const UseCardAbility = (
  { events }: { events: FnContext<MyGameState>["events"] },
  card: tile,
) => {
  switch (card!.instantAbility) {
    case `additionalMove`:
      events.setStage("additionalMove");
      break;
    case `allDirectionMove`:
      events.setStage("allDirectionMove");
      break;
    case `thisDirectionMove`:
      events.setStage("thisDirectionMove");
      break;
    case `diagDirectionMove`:
      events.setStage("diagDirectionMove");
      break;
    case `ortogDirectionMove`:
      events.setStage("ortogDirectionMove");
      break;
    case `anyPointMove`:
      events.setStage("anyPointMove");
      break;
    case `swapCardsMove`:
      events.setStage("swapCardsMove");
      break;
    case `jumpThroughMove`:
      events.setStage("jumpThroughMove");
      break;
    case `minusPenalty`:
      events.setStage("minusPenalty");
      break;
    case `addObjective`:
      events.setStage("addObjective");
      break;
    case `swapObjective`:
      events.setStage("swapObjective");
      break;
    case `swapMarket`:
      events.setStage("swapMarket");
      break;
    case `repeatBoardCard`:
      events.setStage("repeatBoardCard");
      break;
    case `repeatMarketCard`:
      events.setStage("repeatMarketCard");
      break;
    case `swapRandomDiscard`:
      events.setStage("swapRandomDiscard");
      break;
    case `swapTopDeck`:
      events.setStage("swapTopDeck");
      break;
    case `repeatTopDeckCard`:
      events.setStage("repeatTopDeckCard");
      break;
    case `repeatRandomDiscardCard`:
      events.setStage("repeatRandomDiscardCard");
      break;
    case `repeatChosenDiscardCard`:
      events.setStage("repeatChosenDiscardCard");
      break;
    case `swapChosenDiscard`:
      events.setStage("swapChosenDiscard");
      break;
    case `swapScoringTiles`:
      events.setStage("swapScoringTiles");
      break;
    default:
      break;
  }
};

export const ResetMarket: MoveFn<MyGameState> = (
  { G, playerID, random },
  playerId,
  penalty,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (G.resetCounter !== 1) {
    return INVALID_MOVE;
  }
  G.penalty[Number(playerID)] += penalty;
  const discardCards = random.Shuffle(G.market.splice(0, 4));
  G.discardCards.push(...discardCards);
  const length = G.tiles.length;
  if (length < 4) {
    G.market.push(...G.tiles.splice(0, length));
    G.tiles.push(...G.discardCards);
    G.market.push(...G.tiles.splice(0, 4 - G.tiles.length));
  } else {
    G.market.push(...G.tiles.splice(0, 4));
  }
  G.resetCounter = 0;
};

export const ActionTileMoveCard: MoveFn<MyGameState> = (
  { G, ctx, events, playerID },
  playerId,
  parentCardId,
  newCellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  if (
    G.actionMoveCard !== null &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `allDirectionMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `thisDirectionMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `diagDirectionMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `ortogDirectionMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `anyPointMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `jumpThroughMove`
  ) {
    if (parentCardId !== G.actionMoveCard.cardId) {
      return INVALID_MOVE;
    }
  }
  const userParentCardId = parentCardId - Math.floor(parentCardId / 16) * 16;
  if (
    Number(playerID) !== Math.floor(parentCardId / 16) ||
    G.cells[Number(playerID)][userParentCardId] === null
  ) {
    return INVALID_MOVE;
  }
  const userNewCellId = newCellId - Math.floor(newCellId / 16) * 16;
  if (ctx.activePlayers?.[ctx.currentPlayer] === `swapCardsMove`) {
    if (G.cells[Number(playerID)][userNewCellId] === null) {
      return INVALID_MOVE;
    }
  } else {
    if (G.cells[Number(playerID)][userNewCellId] !== null) {
      return INVALID_MOVE;
    }
  }
  if (Number(playerID) !== Math.floor(newCellId / 16)) {
    return INVALID_MOVE;
  }
  if (ctx.activePlayers?.[ctx.currentPlayer] === `swapCardsMove`) {
    if (G.currentCardId === userNewCellId) {
      return INVALID_MOVE;
    }
  } else {
    if (G.currentCardId === userParentCardId) {
      return INVALID_MOVE;
    }
  }
  const rowId = Math.floor(G.currentCardId! / 4);
  const columnId = G.currentCardId! % 4;
  let positionLeft = null;
  let positionTop = null;
  let allDirection = false;
  let diagDirection = false;
  let notDiagDirection = false;
  if (
    ctx.activePlayers?.[ctx.currentPlayer] !== `anyPointMove` &&
    ctx.activePlayers?.[ctx.currentPlayer] !== `swapCardsMove`
  ) {
    if (
      (G.actionMoveDirection === null &&
        ctx.activePlayers?.[ctx.currentPlayer] === `additionalMove`) ||
      ctx.activePlayers?.[ctx.currentPlayer] === `actionTileMoveCard` ||
      ctx.activePlayers?.[ctx.currentPlayer] === `thisDirectionMove` ||
      ctx.activePlayers?.[ctx.currentPlayer] === `diagDirectionMove` ||
      ctx.activePlayers?.[ctx.currentPlayer] === `ortogDirectionMove` ||
      ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`
    ) {
      G.actionMoveDirection = null;
      if (ctx.activePlayers?.[ctx.currentPlayer] === `diagDirectionMove`) {
        diagDirection = true;
      } else if (
        ctx.activePlayers?.[ctx.currentPlayer] === `ortogDirectionMove`
      ) {
        notDiagDirection = true;
      } else {
        positionLeft = G.actionTiles[Number(playerID)][`left`][rowId];
        positionTop = G.actionTiles[Number(playerID)][`top`][columnId];
      }
    } else if (ctx.activePlayers?.[ctx.currentPlayer] === `allDirectionMove`) {
      allDirection = true;
    }
    switch (userParentCardId) {
      case 0:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 2 && G.cells[Number(playerID)][1] !== null) ||
            (userNewCellId === 8 && G.cells[Number(playerID)][4] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 4
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 1
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if ((allDirection || diagDirection) && userNewCellId === 5) {
            break;
          }
        }
        return INVALID_MOVE;
      case 1:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 3 && G.cells[Number(playerID)][2] !== null) ||
            (userNewCellId === 9 && G.cells[Number(playerID)][5] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 0
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 5
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 2
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 4 || userNewCellId === 6)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 2:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 0 && G.cells[Number(playerID)][1] !== null) ||
            (userNewCellId === 10 && G.cells[Number(playerID)][6] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 1
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 6
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 3
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 5 || userNewCellId === 7)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 3:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 1 && G.cells[Number(playerID)][2] !== null) ||
            (userNewCellId === 11 && G.cells[Number(playerID)][7] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 7
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 2
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if ((allDirection || diagDirection) && userNewCellId === 6) {
            break;
          }
        }
        return INVALID_MOVE;
      case 4:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 6 && G.cells[Number(playerID)][5] !== null) ||
            (userNewCellId === 12 && G.cells[Number(playerID)][8] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 0
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 8
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 5
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 1 || userNewCellId === 9)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 5:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 7 && G.cells[Number(playerID)][6] !== null) ||
            (userNewCellId === 13 && G.cells[Number(playerID)][9] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 1
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 9
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 4
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 6
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 0 ||
              userNewCellId === 2 ||
              userNewCellId === 8 ||
              userNewCellId === 10)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 6:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 4 && G.cells[Number(playerID)][5] !== null) ||
            (userNewCellId === 14 && G.cells[Number(playerID)][10] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 2
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 10
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 5
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 7
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 1 ||
              userNewCellId === 3 ||
              userNewCellId === 9 ||
              userNewCellId === 11)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 7:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 5 && G.cells[Number(playerID)][6] !== null) ||
            (userNewCellId === 15 && G.cells[Number(playerID)][11] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 3
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 11
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 6
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 2 || userNewCellId === 10)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 8:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 0 && G.cells[Number(playerID)][4] !== null) ||
            (userNewCellId === 10 && G.cells[Number(playerID)][9] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 4
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 12
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 9
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 5 || userNewCellId === 13)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 9:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 1 && G.cells[Number(playerID)][5] !== null) ||
            (userNewCellId === 11 && G.cells[Number(playerID)][10] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 5
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 13
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 8
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 10
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 4 ||
              userNewCellId === 6 ||
              userNewCellId === 12 ||
              userNewCellId === 14)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 10:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 2 && G.cells[Number(playerID)][6] !== null) ||
            (userNewCellId === 8 && G.cells[Number(playerID)][9] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 6
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 14
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 9
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 11
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 5 ||
              userNewCellId === 7 ||
              userNewCellId === 13 ||
              userNewCellId === 15)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 11:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 3 && G.cells[Number(playerID)][7] !== null) ||
            (userNewCellId === 9 && G.cells[Number(playerID)][10] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 7
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вниз" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вниз" || positionTop === "Вниз"))) &&
            userNewCellId === 15
          ) {
            G.actionMoveDirection = `Вниз`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 10
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 6 || userNewCellId === 14)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 12:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 4 && G.cells[Number(playerID)][8] !== null) ||
            (userNewCellId === 14 && G.cells[Number(playerID)][13] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 8
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 13
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if ((allDirection || diagDirection) && userNewCellId === 9) {
            break;
          }
        }
        return INVALID_MOVE;
      case 13:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 5 && G.cells[Number(playerID)][9] !== null) ||
            (userNewCellId === 15 && G.cells[Number(playerID)][14] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 9
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 12
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 14
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 8 || userNewCellId === 10)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 14:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 6 && G.cells[Number(playerID)][10] !== null) ||
            (userNewCellId === 12 && G.cells[Number(playerID)][13] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 10
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 13
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вправо" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вправо" || positionTop === "Вправо"))) &&
            userNewCellId === 15
          ) {
            G.actionMoveDirection = `Вправо`;
            break;
          } else if (
            (allDirection || diagDirection) &&
            (userNewCellId === 9 || userNewCellId === 11)
          ) {
            break;
          }
        }
        return INVALID_MOVE;
      case 15:
        if (ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
          if (
            (userNewCellId === 7 && G.cells[Number(playerID)][11] !== null) ||
            (userNewCellId === 13 && G.cells[Number(playerID)][14] !== null)
          ) {
            break;
          }
        } else {
          if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Вверх" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Вверх" || positionTop === "Вверх"))) &&
            userNewCellId === 11
          ) {
            G.actionMoveDirection = `Вверх`;
            break;
          } else if (
            (notDiagDirection ||
              allDirection ||
              G.actionMoveDirection === "Влево" ||
              (G.actionMoveDirection === null &&
                (positionLeft === "Влево" || positionTop === "Влево"))) &&
            userNewCellId === 14
          ) {
            G.actionMoveDirection = `Влево`;
            break;
          } else if ((allDirection || diagDirection) && userNewCellId === 10) {
            break;
          }
        }
        return INVALID_MOVE;
      default:
        return INVALID_MOVE;
    }
    if (ctx.activePlayers?.[ctx.currentPlayer] === `actionTileMoveCard`) {
      G.actionMoveCard = {
        card: G.cells[Number(playerID)][userParentCardId]!,
        cardId: userNewCellId,
      };
    }
  }
  if (ctx.activePlayers?.[ctx.currentPlayer] === `swapCardsMove`) {
    const swapThisCard = G.cells[Number(playerID)][userParentCardId];
    const swappedcard = G.cells[Number(playerID)][userNewCellId];
    G.cells[Number(playerID)][userParentCardId] = swappedcard;
    G.cells[Number(playerID)][userNewCellId] = swapThisCard;
  } else {
    G.cells[Number(playerID)][userNewCellId] =
      G.cells[Number(playerID)][userParentCardId];
    G.cells[Number(playerID)][userParentCardId] = null;
  }
  if (ctx.activePlayers?.[ctx.currentPlayer] === `actionTileMoveCard`) {
    UseCardAbility({ events }, G.cells[Number(playerID)][G.currentCardId!]!);
  } else {
    CheckIfStartScoringTilesIsDone({ G, ctx, events });
  }
};

export const EndGameScoringActivatedCard: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
  cellId,
) => {
  if (Number(playerID) !== Number(playerId)) {
    return INVALID_MOVE;
  }
  const userCellId = cellId - Math.floor(cellId / 16) * 16;
  if (
    Number(playerID) !== Math.floor(cellId / 16) ||
    G.cells[Number(playerID)][userCellId] === null ||
    G.cells[Number(playerID)][userCellId]?.isEndGameScoringActivated === true
  ) {
    return INVALID_MOVE;
  }
  const rows = [
    [0, 1, 2, 3],
    [4, 5, 6, 7],
    [8, 9, 10, 11],
    [12, 13, 14, 15],
  ];
  const cols = [
    [0, 4, 8, 12],
    [1, 5, 9, 13],
    [2, 6, 10, 14],
    [3, 7, 11, 15],
  ];
  let includes = false;
  rows.forEach((element) => {
    if (element.includes(userCellId)) {
      includes = true;
    }
  });
  if (includes === false) {
    cols.forEach((element) => {
      if (element.includes(userCellId)) {
        includes = true;
      }
    });
  }
  if (includes === false) {
    return INVALID_MOVE;
  }
  G.cells[Number(playerID)][userCellId]!.isEndGameScoringActivated = true;
  let left = false;
  let top = false;
  G.scoringTilesSuccessArray.forEach((element) => {
    if (element?.left === userCellId) {
      left = true;
    }
    if (element?.top === userCellId) {
      top = true;
    }
  });
  let ind = null;
  if (left && top) {
    ind = G.scoringTilesSuccessArray.findIndex(
      (el) => el.left === cellId && el.top === cellId,
    );
  } else if (left) {
    ind = G.scoringTilesSuccessArray.findIndex((el) => el.left === cellId);
  } else if (top) {
    ind = G.scoringTilesSuccessArray.findIndex((el) => el.top === cellId);
  }
  if (ind !== null) {
    if (G.scoringTilesSuccessArray[ind]?.both === true) {
      G.scoringTilesSuccessArray[ind].both = false;
    } else {
      G.scoringTilesSuccessArray.splice(ind, 1);
      G.scoringTilesSuccessNumber--;
    }
  }
  if (G.scoringTilesSuccessNumber === 0) {
    if (G.scoringTilesSuccessBonusNumber === 0) {
      events.endTurn();
    } else {
      events.setStage("personalObjectiveActivated");
    }
  } else {
    events.setStage(`endGameScoringActivatedCard`);
  }
};

export const PersonalObjectiveActivated: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
  cellId,
) => {
  if (
    playerId !== Number(playerID) ||
    G.personalObjectiveTiles[Number(playerID)][cellId]
      .personalObjectiveActivated === true
  ) {
    return INVALID_MOVE;
  }
  G.personalObjectiveTiles[Number(playerID)][
    cellId
  ].personalObjectiveActivated = true;
  G.scoringTilesSuccessBonusNumber--;
  if (G.scoringTilesSuccessBonusNumber === 0) {
    events.endTurn();
  } else {
    events.setStage("personalObjectiveActivated");
  }
};

export const SwapScoringTiles: MoveFn<MyGameState> = (
  { G, playerID, events },
  playerId,
  firstScoringTile,
  secondScoringTile,
) => {
  if (playerId !== Number(playerID)) {
    return INVALID_MOVE;
  }
};
