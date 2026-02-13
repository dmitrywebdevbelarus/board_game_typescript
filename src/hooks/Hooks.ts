import type { Ctx, FnContext, PlayerID } from "boardgame.io";
import { UseCardAbility } from "../moves/Moves";
import type { MyGameState, numbers, objectiveTile, scoringTiles } from "../types/Types";

export const CheckIfStartScoringTilesIsDone = ({ G, ctx, events }: { G: MyGameState; ctx: Ctx; events: FnContext<MyGameState>['events']; }) => {
    if (ctx.activePlayers?.[ctx.currentPlayer] === `additionalMove` || ctx.activePlayers?.[ctx.currentPlayer] === `allDirectionMove` || ctx.activePlayers?.[ctx.currentPlayer] === `thisDirectionMove` || ctx.activePlayers?.[ctx.currentPlayer] === `diagDirectionMove` || ctx.activePlayers?.[ctx.currentPlayer] === `ortagDirectionMove` || ctx.activePlayers?.[ctx.currentPlayer] === `anyPointMove` || ctx.activePlayers?.[ctx.currentPlayer] === `swapCardsMove` || ctx.activePlayers?.[ctx.currentPlayer] === `jumpThroughMove`) {
        CheckScoringTilesIsDone({ G, ctx, events } as FnContext<MyGameState>);
    } else {
        if (ctx.activePlayers?.[ctx.currentPlayer] === `endGameScoringActivatedCard`) {
            if (G.scoringTilesSuccessNumber === 0) {
                if (G.scoringTilesSuccessBonusNumber === 0) {
                    events.endTurn();
                } else {
                    events.setStage('personalObjectiveActivated');
                }
            } else {
                events.setStage('endGameScoringActivatedCard');
            }
        } else if (ctx.activePlayers?.[ctx.currentPlayer] === `personalObjectiveActivated`) {
            if (G.scoringTilesSuccessBonusNumber === 0) {
                events.endTurn();
            } else {
                events.setStage('personalObjectiveActivated');
            }
        } else {
            events.endTurn();
        }
    }
};

export const CheckIsItFirstOrLastTurnActions = ({ G, playerID, events }: { G: MyGameState; playerID: PlayerID; events: FnContext<MyGameState>['events']; }, length: number) => {
    if (length !== 0 && length !== 15) {
        events.setStage('actionTileMoveCard');
    } else if (length === 0 || length === 15) {
        UseCardAbility({ G, playerID, events });
    }
};

export const CheckScoringTilesIsDone = ({ G, ctx, events }: FnContext<MyGameState>) => {
    const rows = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]];
    const allRowCards: (scoringTiles[`bonus`] | null)[][] = [];
    rows.forEach((row, indexR) => {
        allRowCards[indexR] = [];
        for (const cellR of row) {
            if (G.cells[Number(ctx.currentPlayer)][cellR] !== null) {
                allRowCards[indexR].push({
                    number: G.cells[Number(ctx.currentPlayer)][cellR]![`number`],
                    color: G.cells[Number(ctx.currentPlayer)][cellR]![`color`],
                    symbol: G.cells[Number(ctx.currentPlayer)][cellR]![`symbol`],
                });
            } else {
                allRowCards[indexR].push(null);
            }
        }
    });
    const cols = [[0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15]];
    const allColCards: (scoringTiles[`bonus`] | null)[][] = [];
    cols.forEach((col, indexC) => {
        allColCards[indexC] = [];
        for (const cellC of col) {
            if (G.cells[Number(ctx.currentPlayer)][cellC] !== null) {
                allColCards[indexC].push({
                    number: G.cells[Number(ctx.currentPlayer)][cellC]![`number`],
                    color: G.cells[Number(ctx.currentPlayer)][cellC]![`color`],
                    symbol: G.cells[Number(ctx.currentPlayer)][cellC]![`symbol`],
                });
            } else {
                allColCards[indexC].push(null);
            }
        }
    });
    let successBonus = 0;
    let leftSuccess = null;
    G.scoringTiles[Number(ctx.currentPlayer)][`left`].forEach((scoringTile, scoreIndex) => {
        if (!G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].success || !G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].successBonus) {
            if (!G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].success) {
                let isDone = true;
                const rowCardsNumbers: (numbers | null | undefined)[] = allRowCards[scoreIndex].map(el => el?.number);
                scoringTile[`numbers`].forEach(number => {
                    if (rowCardsNumbers.includes(number)) {
                        const ind = rowCardsNumbers.findIndex(num => num === number);
                        rowCardsNumbers.splice(ind, 1, null);
                    } else {
                        isDone = false;
                    }
                });
                if (isDone) {
                    G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].success = true;
                    leftSuccess = scoreIndex;
                }
            }
            if (G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].success && !G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].successBonus) {
                let isNumberDone = true;
                let isSymbolDone = true;
                let isColorDone = true;
                const rowCards = allRowCards[scoreIndex].map(el => el);
                if (!rowCards.map(el => el?.number).includes(scoringTile[`bonus`].number)) {
                    isNumberDone = false;
                }
                if (!rowCards.map(el => el?.symbol).includes(scoringTile[`bonus`].symbol)) {
                    isSymbolDone = false;
                }
                if (!rowCards.map(el => el?.color).includes(scoringTile[`bonus`].color)) {
                    isColorDone = false;
                }
                if (isNumberDone && isSymbolDone && isColorDone) {
                    G.scoringTiles[Number(ctx.currentPlayer)][`left`][scoreIndex].successBonus = true;
                    successBonus += 1;
                }
            }
        }
    });
    let topSuccess = null;
    G.scoringTiles[Number(ctx.currentPlayer)][`top`].forEach((scoringTile, scoreIndex) => {
        if (!G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].success || !G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].successBonus) {
            if (!G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].success) {
                let isDone = true;
                const colCardsNumbers: (numbers | null | undefined)[] = allColCards[scoreIndex].map(el => el?.number);
                scoringTile[`numbers`].forEach(number => {
                    if (colCardsNumbers.includes(number)) {
                        const ind = colCardsNumbers.findIndex(num => num === number);
                        colCardsNumbers.splice(ind, 1, null);
                    } else {
                        isDone = false;
                    }
                });
                if (isDone) {
                    G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].success = true;
                    topSuccess = scoreIndex;
                }
            }
            if (G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].success && !G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].successBonus) {
                let isNumberDone = true;
                let isSymbolDone = true;
                let isColorDone = true;
                const colCards = allColCards[scoreIndex].map(el => el);
                if (!colCards.map(el => el?.number).includes(scoringTile[`bonus`].number)) {
                    isNumberDone = false;
                }
                if (!colCards.map(el => el?.symbol).includes(scoringTile[`bonus`].symbol)) {
                    isSymbolDone = false;
                }
                if (!colCards.map(el => el?.color).includes(scoringTile[`bonus`].color)) {
                    isColorDone = false;
                }
                if (isNumberDone && isSymbolDone && isColorDone) {
                    G.scoringTiles[Number(ctx.currentPlayer)][`top`][scoreIndex].successBonus = true;
                    successBonus += 1;
                }
            }
        }
    });
    if (leftSuccess !== null && topSuccess !== null) {
        G.scoringTilesSuccessArray.push({
            left: leftSuccess,
            top: topSuccess,
            both: true,
        });
        G.scoringTilesSuccessNumber += 2;
    } else if (leftSuccess !== null) {
        G.scoringTilesSuccessArray.push({
            left: leftSuccess,
        });
        G.scoringTilesSuccessNumber++;
    } else if (topSuccess !== null) {
        G.scoringTilesSuccessArray.push({
            top: topSuccess,
        });
        G.scoringTilesSuccessNumber++;
    }
    if (successBonus !== 0) {
        G.scoringTilesSuccessBonusNumber = successBonus;
    }
    if (G.scoringTilesSuccessNumber === 0) {
        if (G.scoringTilesSuccessBonusNumber === 0) {
            events.endTurn();
        } else {
            events.setStage('personalObjectiveActivated');
        }
    } else {
        events.setStage(`endGameScoringActivatedCard`);
    }
};

export const CheckObjectivesIsDone = ({ G, ctx }: { G: MyGameState; ctx: Ctx; }, objectives: objectiveTile[]) => {
    const colors = [`Желтый`, `Синий`, `Зеленый`, `Красный`, `Оранжевый`];
    const numbers = [1, 2, 3, 4];
    const symbols = [`Круг`, `Многоугольник`, `Квадрат`, `Треугольник`];
    objectives.forEach(objectiveTile => {
        if (objectiveTile.isDone === false) {
            for (let p = 0; p < ctx.numPlayers; p++) {
                switch (objectiveTile.type) {
                    case `threeGlobalObjectives`:
                        // TODO Check just global/personal obj?!
                        {
                            let objRes = 0;
                            G.objectiveTiles.forEach(objTile => {
                                if (objTile.winners.includes(p as numbers)) {
                                    objRes += 1;
                                }
                            });
                            if (objRes > 2) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `allFourTopScoringTiles`:
                        if (G.scoringTiles[p][`top`].filter(scoringTile => scoringTile.success).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `allFourLeftScoringTiles`:

                        if (G.scoringTiles[p][`left`].filter(scoringTile => scoringTile.success).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `topLeftFiveScoringTiles`:
                        if ((G.scoringTiles[p][`top`].filter(scoringTile => scoringTile.success).length + G.scoringTiles[p][`left`].filter(scoringTile => scoringTile.success).length) > 4) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `allEightScoringTiles`:
                        if ((G.scoringTiles[p][`top`].filter(scoringTile => scoringTile.success).length + G.scoringTiles[p][`left`].filter(scoringTile => scoringTile.success).length) > 7) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `allFourRawTiles`:
                        {
                            const rows = [[0, 1, 2, 3], [4, 5, 6, 7], [8, 9, 10, 11], [12, 13, 14, 15]];
                            let doneRaw = false;
                            rows.forEach((row) => {
                                const allFourRawTilesRowsCards = [];
                                for (const cell of row) {
                                    if (G.cells[p][cell] !== null) {
                                        allFourRawTilesRowsCards.push(G.cells[p][cell]![`number`]);
                                    }
                                }
                                if (allFourRawTilesRowsCards.length === 4) {
                                    doneRaw = true;
                                }
                            });
                            if (doneRaw) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `allFourColTiles`:
                        {
                            const cols = [[0, 4, 8, 12], [1, 5, 9, 13], [2, 6, 10, 14], [3, 7, 11, 15]];
                            let doneCol = false;
                            cols.forEach((col) => {
                                const allFourColTilesColsCards = [];
                                for (const cell of col) {
                                    if (G.cells[p][cell] !== null) {
                                        allFourColTilesColsCards.push(G.cells[p][cell]![`number`]);
                                    }
                                }
                                if (allFourColTilesColsCards.length === 4) {
                                    doneCol = true;
                                }
                            });
                            if (doneCol) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `allFourDiagonalTiles`:
                        {
                            const diags = [[0, 5, 10, 15], [3, 6, 9, 12]];
                            let doneDiag = false;
                            diags.forEach((diag) => {
                                const diagCards = [];
                                for (const cell of diag) {
                                    if (G.cells[p][cell] !== null) {
                                        diagCards.push(G.cells[p][cell]![`number`]);
                                    }
                                }
                                if (diagCards.length === 4) {
                                    doneDiag = true;
                                }
                            });
                            if (doneDiag) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `allFourTwoDiagonalTiles`:
                        {
                            const allDiags = [[0, 5, 10, 15], [3, 6, 9, 12]];
                            let doneDiag1 = false;
                            let doneDiag2 = false;
                            allDiags.forEach((diag, index) => {
                                const allDiagCards = [];
                                for (const cell of diag) {
                                    if (G.cells[p][cell] !== null) {
                                        allDiagCards.push(G.cells[p][cell]![`number`]);
                                    }
                                }
                                if (allDiagCards.length === 4) {
                                    if (index === 0) {
                                        doneDiag1 = true;
                                    } else if (index === 1) {
                                        doneDiag2 = true;
                                    }
                                }
                            });
                            if (doneDiag1 && doneDiag2) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `allFourNumbers`:
                        if (G.cells[p].filter(cell => cell?.number === 1).length > 0 && G.cells[p].filter(cell => cell?.number === 2).length > 0 && G.cells[p].filter(cell => cell?.number === 3).length > 0 && G.cells[p].filter(cell => cell?.number === 4).length > 0) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourNumbersOne`:
                        if (G.cells[p].filter(cell => cell?.number === 1).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourNumbersTwo`:
                        if (G.cells[p].filter(cell => cell?.number === 2).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourNumbersThree`:
                        if (G.cells[p].filter(cell => cell?.number === 3).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourNumbersFour`:
                        if (G.cells[p].filter(cell => cell?.number === 4).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `allFourNumbersOneColor`:
                        colors.forEach((color) => {
                            if (G.cells[p].filter(cell => cell?.color === color && cell?.number === 1).length > 0 && G.cells[p].filter(cell => cell?.color === color && cell?.number === 2).length > 0 && G.cells[p].filter(cell => cell?.color === color && cell?.number === 3).length > 0 && G.cells[p].filter(cell => cell?.color === color && cell?.number === 4).length > 0) {
                                objectiveTile.isDone = true;
                            }
                        });
                        break;
                    case `fourNumbersOneOneColor`:
                        colors.forEach((color) => {
                            if (G.cells[p].filter(cell => cell?.color === color && cell?.number === 1).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        });
                        break;
                    case `fourNumbersTwoOneColor`:
                        colors.forEach((color) => {
                            if (G.cells[p].filter(cell => cell?.color === color && cell?.number === 2).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        });
                        break;
                    case `fourNumbersThreeOneColor`:
                        colors.forEach((color) => {
                            if (G.cells[p].filter(cell => cell?.color === color && cell?.number === 3).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        });
                        break;
                    case `fourNumbersFourOneColor`:
                        colors.forEach((color) => {
                            if (G.cells[p].filter(cell => cell?.color === color && cell?.number === 4).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        });
                        break;
                    case `fourCardsOneNumber`:
                        for (let index = 0; index < numbers.length; index++) {
                            if (G.cells[p].filter(cell => cell?.number === numbers[index]).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fiveCardsFiveColors`:
                        {
                            let resCol = 0;
                            colors.forEach((color) => {
                                if (G.cells[p].filter(cell => cell?.color === color).length > 0) {
                                    resCol += 1;
                                }
                            });
                            if (resCol > 4) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourCardsOneColor`:
                        for (let index = 0; index < colors.length; index++) {
                            if (G.cells[p].filter(cell => cell?.color === colors[index]).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourCardsКрасныйColor`:
                        if (G.cells[p].filter(cell => cell?.color === `Красный`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsЗеленыйColor`:
                        if (G.cells[p].filter(cell => cell?.color === `Зеленый`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsСинийColor`:
                        if (G.cells[p].filter(cell => cell?.color === `Синий`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsОранжевыйColor`:
                        if (G.cells[p].filter(cell => cell?.color === `Оранжевый`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsЖелтыйColor`:
                        if (G.cells[p].filter(cell => cell?.color === `Желтый`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `allFourSybmols`:
                        {
                            let symbRes = 0;
                            for (let index = 0; index < symbols.length; index++) {
                                if (G.cells[p].filter(cell => cell?.symbol === symbols[index]).length > 0) {
                                    symbRes += 1;
                                }
                            }
                            if (symbRes > 3) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourCardsOneSybmols`:
                        for (let index = 0; index < symbols.length; index++) {
                            if (G.cells[p].filter(cell => cell?.symbol === symbols[index]).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourCardsSybmolКвадрат`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Квадрат`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsSybmolКруг`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Круг`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsSybmolТреугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Треугольник`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsSybmolМногоугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Многоугольник`).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourNumbersOneFourSymbol`:
                        {
                            let isAllDone1 = 0;
                            for (let index = 0; index < symbols.length; index++) {
                                if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 1).length > 0) {
                                    isAllDone1 += 1;
                                }
                            }
                            if (isAllDone1 > 3) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourNumbersTwoFourSymbol`:
                        {
                            let isAllDone2 = 0;
                            for (let index = 0; index < symbols.length; index++) {
                                if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 2).length > 0) {
                                    isAllDone2 += 1;
                                }
                            }
                            if (isAllDone2 > 3) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourNumbersThreeFourSymbol`:
                        {
                            let isAllDone3 = 0;
                            for (let index = 0; index < symbols.length; index++) {
                                if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 3).length > 0) {
                                    isAllDone3 += 1;
                                }
                            }
                            if (isAllDone3 > 3) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourNumbersFourFourSymbol`:
                        {
                            let isAllDone4 = 0;
                            for (let index = 0; index < symbols.length; index++) {
                                if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 4).length > 0) {
                                    isAllDone4 += 1;
                                }
                            }
                            if (isAllDone4 > 3) {
                                objectiveTile.isDone = true;
                            }
                            break;
                        }
                    case `fourNumbersOneOneSymbol`:
                        for (let index = 0; index < symbols.length; index++) {
                            if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 1).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourNumbersTwoOneSymbol`:
                        for (let index = 0; index < symbols.length; index++) {
                            if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 2).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourNumbersThreeOneSymbol`:
                        for (let index = 0; index < symbols.length; index++) {
                            if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 3).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourNumbersFourOneSymbol`:
                        for (let index = 0; index < symbols.length; index++) {
                            if (G.cells[p].filter(cell => cell?.symbol === symbols[index] && cell?.number === 4).length > 3) {
                                objectiveTile.isDone = true;
                            }
                        }
                        break;
                    case `fourCardsOneSybmolКвадрат`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Квадрат` && cell?.number === 1).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsTwoSybmolКвадрат`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Квадрат` && cell?.number === 2).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsThreeSybmolКвадрат`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Квадрат` && cell?.number === 3).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsFourSybmolКвадрат`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Квадрат` && cell?.number === 4).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsOneSybmolКруг`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Круг` && cell?.number === 1).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsTwoSybmolКруг`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Круг` && cell?.number === 2).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsThreeSybmolКруг`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Круг` && cell?.number === 3).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsFourSybmolКруг`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Круг` && cell?.number === 4).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsOneSybmolТреугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Треугольник` && cell?.number === 1).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsTwoSybmolТреугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Треугольник` && cell?.number === 2).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsThreeSybmolТреугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Треугольник` && cell?.number === 3).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsFourSybmolТреугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Треугольник` && cell?.number === 4).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsOneSybmolМногоугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Многоугольник` && cell?.number === 1).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsTwoSybmolМногоугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Многоугольник` && cell?.number === 2).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsThreeSybmolМногоугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Многоугольник` && cell?.number === 3).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    case `fourCardsFourSybmolМногоугольник`:
                        if (G.cells[p].filter(cell => cell?.symbol === `Многоугольник` && cell?.number === 4).length > 3) {
                            objectiveTile.isDone = true;
                        }
                        break;
                    default:
                        break;
                }
                if (objectiveTile.isDone) {
                    objectiveTile.winners.push(p as numbers);
                }
            }
        }
    });
};

export const OnTurnEnd = ({ G, ctx }: FnContext<MyGameState>) => {
    G.actionMoveCard = null;
    G.actionMoveDirection = null;
    G.resetCounter = 1;
    G.topDeckCounter = 0;
    G.scoringTilesSuccessNumber = 0;
    G.scoringTilesSuccessArray = [];
    G.scoringTilesSuccessBonusNumber = 0;
    if (ctx.turn % ctx.numPlayers === 0) {
        CheckObjectivesIsDone({ G, ctx }, G.objectiveTiles);
    }
};

export const OnGameEnd = ({ G, ctx }: FnContext<MyGameState>) => {
    for (let p = 0; p < ctx.numPlayers; p++) {
        console.log(`Количество целей сверху: ${G.scoringTiles[p][`top`].filter(scoringTile => scoringTile.success).length}`);
        G.score[p] += (G.scoringTiles[p][`left`].filter(scoringTile => scoringTile.success).length + G.scoringTiles[p][`top`].filter(scoringTile => scoringTile.success).length) * G.scoringTilesMultiplier;
        for (let index = 0; index < G.cells[p].length; index++) {
            console.log(`Очки за карточку '${index + 1}' = ${G.cells[p][index]!.basicPoints}`);
            G.score[p] += G.cells[p][index]!.basicPoints;
            if (G.cells[p][index]!.isEndGameScoringActivated === true) {
                console.log(`Очки за карточку конца игры '${index + 1}' = ${G.cells[p][index]!.endGameScoring}`);
                G.score[p] += G.cells[p][index]!.endGameScoring;
            }
        }
        G.objectiveTiles.forEach(objectiveTile => {
            if (objectiveTile.isDone === true) {
                if (objectiveTile.winners.includes(p as numbers)) {
                    console.log(`Очки за глобальную цель конца игры '${objectiveTile.type}' = ${objectiveTile.score}`);
                    G.score[p] += objectiveTile.score;
                }
            }
        });
        const personalObjectiveTiles = G.personalObjectiveTiles[p];
        CheckObjectivesIsDone({ G, ctx }, personalObjectiveTiles);
        personalObjectiveTiles.forEach(objectiveTile => {
            if (objectiveTile.personalObjectiveActivated === true) {
                if (objectiveTile.isDone === true) {
                    console.log(`Очки за личную цель конца игры '${objectiveTile.type}' = ${objectiveTile.score}`);
                    G.score[p] += objectiveTile.score;
                }
            }
        });
        // TODO Add colors/numbers/symbols scoring
        console.log(`Количество штрафов = ${G.penalty[p]}`);
        G.score[p] -= G.penalty[p] * G.penaltyMultiplier;
    }
};
