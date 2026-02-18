import type { BoardProps } from "boardgame.io/react";

export interface MyGameState {
  allObjectiveTiles: objectiveTile[];
  actionMoveDirection: actionMoveDirection | null;
  actionMoveCard: {
    card: tile;
    cardId: cardId;
  } | null;
  scoringTilesSuccessBonusNumber: number;
  scoringTilesSuccessNumber: number;
  scoringTilesSuccessArray: scoringTilesSuccess[];
  personalObjectiveTiles: objectiveTile[][];
  discardObjectives: objectiveTile[];
  discardCards: tile[];
  topDeckCounter: number;
  resetCounter: number;
  topDeckCard: tile | null;
  objectiveTiles: objectiveTile[];
  actionTiles: { left: actionMoveDirection[]; top: actionMoveDirection[] }[];
  scoringTiles: { left: scoringTiles[]; top: scoringTiles[] }[];
  cells: (tile | null)[][];
  currentCardId: cardId | null;
  tiles: tile[];
  market: tile[];
  score: number[];
  penalty: number[];
  scoringTilesMultiplier: number;
  penaltyMultiplier: number;
  openDiscardCards: boolean;
}

export interface scoringTilesSuccess {
  left?: number;
  top?: number;
  both?: boolean;
}

export interface tile {
  color: colors;
  number: numbers;
  symbol: symbols;
  basicPoints: number;
  instantAbility: string;
  isEndGameScoringActivated: boolean;
  endGameScoring: number;
  url: `/img/${colors}_${symbols}_${numbers}.jpg`;
}

export type actionTiles = [`Влево`, `Вправо`, `Вверх`, `Вниз`];

export type numbers = 1 | 2 | 3 | 4;

export type symbols = `Круг` | `Многоугольник` | `Квадрат` | `Треугольник`;

export type colors = `Желтый` | `Синий` | `Зеленый` | `Красный` | `Оранжевый`;

export interface scoringTiles {
  position: scoringTileDirection;
  numbers: [numbers, numbers, numbers];
  success: boolean;
  bonus: {
    number: numbers;
    symbol: symbols;
    color: colors;
  };
  successBonus: boolean;
}

export interface objectiveTile {
  type: string;
  description: string;
  isDone: boolean;
  personalObjectiveActivated: boolean;
  score: number;
  winners: numbers[];
}

type scoringTileDirection = `Влево` | `Вверх`;

type actionMoveDirection = `Влево` | `Вправо` | `Вверх` | `Вниз`;

export type cardId =
  | 0
  | 1
  | 2
  | 3
  | 4
  | 5
  | 6
  | 7
  | 8
  | 9
  | 10
  | 11
  | 12
  | 13
  | 14
  | 15;

export interface MyGameProps extends BoardProps<MyGameState> {
  G: MyGameState;
}
