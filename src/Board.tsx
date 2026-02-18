import type { BoardProps } from "boardgame.io/dist/types/packages/react";
import React from "react";
import type { MyGameState } from "./types/Types";

export class GameBoard extends React.Component<BoardProps<MyGameState>> {
  override render() {
    const tables = [];
    for (let p = 0; p < this.props.ctx.numPlayers; p++) {
      const rows = [];
      const headerCells = [];
      for (let h = 0; h < 4; h++) {
        const tileTop = this.props.G.scoringTiles[p][`top`][h];
        headerCells.push(
          <th
            key={`header-${p}-${h}`}
            className={`thead thead-top ${this.props.G.scoringTiles[p][`top`][h][`success`] === true ? `success-true` : `success-false`}`}
          >
            <span className="actionTilesTop">
              {this.props.G.actionTiles[p][`top`][h]}
            </span>
            <hr />
            <span className="scoringTilesTop">
              {tileTop.success === false ? (
                <>
                  {tileTop[`numbers`].toString()}
                  <hr />
                  <span className="inactive">
                    {tileTop[`bonus`][`number`]},{" "}
                    {tileTop[`bonus`][`symbol`] === `Круг`
                      ? `○`
                      : tileTop[`bonus`][`symbol`] === `Многоугольник`
                        ? `⬠`
                        : tileTop[`bonus`][`symbol`] === `Квадрат`
                          ? `□`
                          : tileTop[`bonus`][`symbol`] === `Треугольник`
                            ? `△`
                            : ``}
                    , {tileTop[`bonus`][`color`]}
                  </span>
                </>
              ) : tileTop.successBonus === false ? (
                <>
                  {tileTop[`bonus`][`number`]},{" "}
                  {tileTop[`bonus`][`symbol`] === `Круг`
                    ? `○`
                    : tileTop[`bonus`][`symbol`] === `Многоугольник`
                      ? `⬠`
                      : tileTop[`bonus`][`symbol`] === `Квадрат`
                        ? `□`
                        : tileTop[`bonus`][`symbol`] === `Треугольник`
                          ? `△`
                          : ``}
                  , {tileTop[`bonus`][`color`]}
                </>
              ) : null}
            </span>
          </th>,
        );
      }
      rows.push(
        <tr key={`row-top-${p}`} className="top">
          <th className="thead">
            Игрок {p + 1}
            <hr />
            Штрафы: <span className="penalty">{this.props.G.penalty[p]}</span>
            <hr />
            <button
              className="penalty-button"
              disabled={
                p === Number(this.props.ctx.currentPlayer)
                  ? this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `actionTileMoveCard`
                    ? false
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `additionalMove`
                      ? false
                      : this.props.ctx.activePlayers?.[
                            this.props.ctx.currentPlayer
                          ] === `allDirectionMove`
                        ? false
                        : this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `thisDirectionMove`
                          ? false
                          : this.props.ctx.activePlayers?.[
                                this.props.ctx.currentPlayer
                              ] === `diagDirectionMove`
                            ? false
                            : this.props.ctx.activePlayers?.[
                                  this.props.ctx.currentPlayer
                                ] === `ortogDirectionMove`
                              ? false
                              : this.props.ctx.activePlayers?.[
                                    this.props.ctx.currentPlayer
                                  ] === `anyPointMove`
                                ? false
                                : this.props.ctx.activePlayers?.[
                                      this.props.ctx.currentPlayer
                                    ] === `swapCardsMove`
                                  ? false
                                  : this.props.ctx.activePlayers?.[
                                        this.props.ctx.currentPlayer
                                      ] === `jumpThroughMove`
                                    ? false
                                    : this.props.ctx.activePlayers?.[
                                          this.props.ctx.currentPlayer
                                        ] === `endGameScoringActivatedCard`
                                      ? false
                                      : this.props.ctx.activePlayers?.[
                                            this.props.ctx.currentPlayer
                                          ] === `personalObjectiveActivated`
                                        ? false
                                        : this.props.ctx.activePlayers?.[
                                              this.props.ctx.currentPlayer
                                            ] === `minusPenalty`
                                          ? false
                                          : this.props.ctx.activePlayers?.[
                                                this.props.ctx.currentPlayer
                                              ] === `addObjective`
                                            ? false
                                            : this.props.ctx.activePlayers?.[
                                                  this.props.ctx.currentPlayer
                                                ] === `swapObjective`
                                              ? false
                                              : this.props.ctx.activePlayers?.[
                                                    this.props.ctx.currentPlayer
                                                  ] === `swapMarket`
                                                ? false
                                                : this.props.ctx
                                                      .activePlayers?.[
                                                      this.props.ctx
                                                        .currentPlayer
                                                    ] === `repeatBoardCard`
                                                  ? false
                                                  : this.props.ctx
                                                        .activePlayers?.[
                                                        this.props.ctx
                                                          .currentPlayer
                                                      ] === `repeatMarketCard`
                                                    ? false
                                                    : this.props.ctx
                                                          .activePlayers?.[
                                                          this.props.ctx
                                                            .currentPlayer
                                                        ] ===
                                                        `swapRandomDiscard`
                                                      ? false
                                                      : this.props.ctx
                                                            .activePlayers?.[
                                                            this.props.ctx
                                                              .currentPlayer
                                                          ] === `swapTopDeck`
                                                        ? false
                                                        : this.props.ctx
                                                              .activePlayers?.[
                                                              this.props.ctx
                                                                .currentPlayer
                                                            ] ===
                                                            `repeatTopDeckCard`
                                                          ? false
                                                          : this.props.ctx
                                                                .activePlayers?.[
                                                                this.props.ctx
                                                                  .currentPlayer
                                                              ] ===
                                                              `repeatRandomDiscardCard`
                                                            ? false
                                                            : this.props.ctx
                                                                  .activePlayers?.[
                                                                  this.props.ctx
                                                                    .currentPlayer
                                                                ] ===
                                                                `repeatChosenDiscardCard`
                                                              ? false
                                                              : this.props.ctx
                                                                    .activePlayers?.[
                                                                    this.props
                                                                      .ctx
                                                                      .currentPlayer
                                                                  ] ===
                                                                  `swapChosenDiscard`
                                                                ? false
                                                                : this.props.ctx
                                                                      .activePlayers?.[
                                                                      this.props
                                                                        .ctx
                                                                        .currentPlayer
                                                                    ] ===
                                                                    `swapScoringTiles`
                                                                  ? false
                                                                  : true
                  : true
              }
              onClick={() =>
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `actionTileMoveCard`
                  ? this.props.moves.GetPenalty(p)
                  : this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `additionalMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `endGameScoringActivatedCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `personalObjectiveActivated` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `allDirectionMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `thisDirectionMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `diagDirectionMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `ortogDirectionMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `anyPointMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapCardsMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `jumpThroughMove` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `minusPenalty` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `addObjective` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapObjective` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapMarket` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatBoardCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatMarketCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapRandomDiscard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapTopDeck` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatTopDeckCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatRandomDiscardCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatChosenDiscardCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapChosenDiscard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapScoringTiles`
                    ? this.props.moves.DenyAction(p)
                    : undefined
              }
            >
              {this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `actionTileMoveCard`
                ? `Не двигать за 1 штраф`
                : this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `additionalMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `endGameScoringActivatedCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `personalObjectiveActivated` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `allDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `thisDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `diagDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `ortogDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `anyPointMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapCardsMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `jumpThroughMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `minusPenalty` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `addObjective` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapObjective` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapMarket` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatBoardCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatMarketCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapRandomDiscard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapTopDeck` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatTopDeckCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatRandomDiscardCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatChosenDiscardCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapChosenDiscard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapChosenDiscard`
                  ? `Отказаться от действия`
                  : `Возьмите карту с рынка`}
            </button>
            <button
              className="minus-penalty-button"
              hidden={
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `minusPenalty`
                  ? false
                  : this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `addObjective`
                    ? false
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `repeatTopDeckCard`
                      ? this.props.G.topDeckCard === null
                        ? false
                        : true
                      : this.props.ctx.activePlayers?.[
                            this.props.ctx.currentPlayer
                          ] === `repeatRandomDiscardCard`
                        ? this.props.G.topDeckCard === null
                          ? false
                          : true
                        : this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `repeatChosenDiscardCard` ||
                            this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `swapChosenDiscard`
                          ? this.props.G.openDiscardCards === false
                            ? false
                            : true
                          : true
              }
              onClick={() =>
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `minusPenalty`
                  ? this.props.moves.MinusPenalty(p)
                  : this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `addObjective`
                    ? this.props.moves.AddObjective(p)
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `repeatTopDeckCard`
                      ? this.props.moves.GetTopDeckCard(p)
                      : this.props.ctx.activePlayers?.[
                            this.props.ctx.currentPlayer
                          ] === `repeatRandomDiscardCard`
                        ? this.props.moves.GetRandomDiscardCard(p)
                        : this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `repeatChosenDiscardCard` ||
                            this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `swapChosenDiscard`
                          ? this.props.moves.OpenDiscardCards(p)
                          : undefined
              }
            >
              {this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `minusPenalty`
                ? `-2 штрафа`
                : this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `addObjective`
                  ? `Взять цель`
                  : this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatTopDeckCard` ||
                      this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `repeatRandomDiscardCard`
                    ? `Открыть карту`
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `repeatChosenDiscardCard` ||
                        this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `swapChosenDiscard`
                      ? `Открыть сброс`
                      : ``}
            </button>
          </th>
          {headerCells}
        </tr>,
      );
      for (let i = 0; i < 4; i++) {
        const cells = [];
        for (let j = 0; j < 4; j++) {
          const id = 16 * p + 4 * i + j;
          const cellContent =
            this.props.G.cells[Math.floor(id / 16)][
              id - Math.floor(id / 16) * 16
            ] !== null ? (
              <img
                draggable={
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `actionTileMoveCard`
                    ? this.props.G.currentCardId ===
                      id - Math.floor(id / 16) * 16
                      ? false
                      : true
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `additionalMove`
                      ? this.props.G.currentCardId ===
                        id - Math.floor(id / 16) * 16
                        ? false
                        : this.props.G.actionMoveCard?.cardId ===
                            id - Math.floor(id / 16) * 16
                          ? true
                          : this.props.G.actionMoveCard === null
                            ? true
                            : false
                      : this.props.ctx.activePlayers?.[
                            this.props.ctx.currentPlayer
                          ] === `allDirectionMove`
                        ? this.props.G.currentCardId ===
                          id - Math.floor(id / 16) * 16
                          ? false
                          : true
                        : this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `thisDirectionMove`
                          ? this.props.G.currentCardId ===
                            id - Math.floor(id / 16) * 16
                            ? false
                            : true
                          : this.props.ctx.activePlayers?.[
                                this.props.ctx.currentPlayer
                              ] === `diagDirectionMove`
                            ? this.props.G.currentCardId ===
                              id - Math.floor(id / 16) * 16
                              ? false
                              : true
                            : this.props.ctx.activePlayers?.[
                                  this.props.ctx.currentPlayer
                                ] === `ortogDirectionMove`
                              ? this.props.G.currentCardId ===
                                id - Math.floor(id / 16) * 16
                                ? false
                                : true
                              : this.props.ctx.activePlayers?.[
                                    this.props.ctx.currentPlayer
                                  ] === `anyPointMove`
                                ? this.props.G.currentCardId ===
                                  id - Math.floor(id / 16) * 16
                                  ? false
                                  : true
                                : this.props.ctx.activePlayers?.[
                                      this.props.ctx.currentPlayer
                                    ] === `swapCardsMove`
                                  ? this.props.G.currentCardId ===
                                    id - Math.floor(id / 16) * 16
                                    ? false
                                    : true
                                  : this.props.ctx.activePlayers?.[
                                        this.props.ctx.currentPlayer
                                      ] === `jumpThroughMove`
                                    ? this.props.G.currentCardId ===
                                      id - Math.floor(id / 16) * 16
                                      ? false
                                      : true
                                    : this.props.ctx.activePlayers?.[
                                          this.props.ctx.currentPlayer
                                        ] === `swapMarket`
                                      ? this.props.G.currentCardId ===
                                        id - Math.floor(id / 16) * 16
                                        ? false
                                        : true
                                      : this.props.ctx.activePlayers?.[
                                            this.props.ctx.currentPlayer
                                          ] === `swapChosenDiscard`
                                        ? this.props.G.currentCardId ===
                                          id - Math.floor(id / 16) * 16
                                          ? false
                                          : true
                                        : false
                }
                data-cellimgid={id}
                id={`cell${id}`}
                className="cell-img"
                src={
                  this.props.G.cells[Math.floor(id / 16)][
                    id - Math.floor(id / 16) * 16
                  ]?.url
                }
                onDragStart={
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `actionTileMoveCard` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `additionalMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `allDirectionMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `thisDirectionMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `diagDirectionMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `ortogDirectionMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `anyPointMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `swapCardsMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `jumpThroughMove` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `swapMarket` ||
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `swapChosenDiscard`
                    ? (event) => {
                        event.dataTransfer.setData(
                          "text/plain",
                          event.currentTarget.id,
                        );
                        event.dataTransfer.effectAllowed = "move";
                      }
                    : undefined
                }
                onClick={() =>
                  this.props.ctx.activePlayers?.[
                    this.props.ctx.currentPlayer
                  ] === `swapRandomDiscard`
                    ? this.props.G.currentCardId !==
                      id - Math.floor(id / 16) * 16
                      ? this.props.G.cells[Math.floor(id / 16)][
                          id - Math.floor(id / 16) * 16
                        ]?.isEndGameScoringActivated === false
                        ? this.props.moves.SwapRandomDiscard(p, id)
                        : undefined
                      : undefined
                    : this.props.ctx.activePlayers?.[
                          this.props.ctx.currentPlayer
                        ] === `swapTopDeck`
                      ? this.props.G.currentCardId !==
                        id - Math.floor(id / 16) * 16
                        ? this.props.G.cells[Math.floor(id / 16)][
                            id - Math.floor(id / 16) * 16
                          ]?.isEndGameScoringActivated === false
                          ? this.props.moves.SwapTopDeck(p, id)
                          : undefined
                        : undefined
                      : this.props.ctx.activePlayers?.[
                            this.props.ctx.currentPlayer
                          ] === `endGameScoringActivatedCard`
                        ? this.props.G.cells[Math.floor(id / 16)][
                            id - Math.floor(id / 16) * 16
                          ]?.isEndGameScoringActivated === false
                          ? this.props.moves.EndGameScoringActivatedCard(p, id)
                          : undefined
                        : this.props.ctx.activePlayers?.[
                              this.props.ctx.currentPlayer
                            ] === `repeatBoardCard`
                          ? this.props.G.currentCardId !==
                            id - Math.floor(id / 16) * 16
                            ? this.props.G.cells[Math.floor(id / 16)][
                                id - Math.floor(id / 16) * 16
                              ]?.isEndGameScoringActivated === false
                              ? this.props.G.cells[Math.floor(id / 16)][
                                  id - Math.floor(id / 16) * 16
                                ]?.instantAbility !== `repeatBoardCard`
                                ? this.props.moves.RepeatBoardCard(p, id)
                                : undefined
                              : undefined
                            : undefined
                          : undefined
                }
              />
            ) : null;
          cells.push(
            <td
              key={`cell-${id}`}
              className={`cell ${this.props.G.cells[Math.floor(id / 16)][id - Math.floor(id / 16) * 16]?.isEndGameScoringActivated === true ? `activated-true` : `activated-false`}`}
              id={`cell${id}`}
              data-id={id}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
              }}
              onDrop={(event) => {
                {
                  event.preventDefault();
                  const dataId = event.dataTransfer.getData("text/plain");
                  const draggedElement = document.getElementById(dataId);
                  if (
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `chooseMarketCard`
                  ) {
                    this.props.moves.ChooseMarketCard(
                      p,
                      parseInt(draggedElement!.dataset.marketimgid!),
                      parseInt(event.currentTarget.dataset.id!),
                    );
                  } else if (
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `placeTopDeckCard`
                  ) {
                    this.props.moves.PlaceTopDeckCard(
                      p,
                      parseInt(event.currentTarget.dataset.id!),
                    );
                  } else if (
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `actionTileMoveCard` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `additionalMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `allDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `thisDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `diagDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `ortogDirectionMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `anyPointMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapCardsMove` ||
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `jumpThroughMove`
                  ) {
                    this.props.moves.ActionTileMoveCard(
                      p,
                      parseInt(draggedElement!.dataset.id!),
                      parseInt(
                        event.currentTarget.dataset.id ??
                          event.currentTarget.dataset.cellimgid!,
                      ),
                    );
                  } else if (
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapMarket` &&
                    this.props.G.cells[Math.floor(id / 16)][
                      id - Math.floor(id / 16) * 16
                    ]?.isEndGameScoringActivated === false
                  ) {
                    this.props.moves.SwapMarket(
                      p,
                      parseInt(event.currentTarget.dataset.id!),
                      parseInt(draggedElement!.dataset.marketimgid!),
                    );
                  } else if (
                    this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapChosenDiscard` &&
                    this.props.G.cells[Math.floor(id / 16)][
                      id - Math.floor(id / 16) * 16
                    ]?.isEndGameScoringActivated === false
                  ) {
                    this.props.moves.SwapChosenDiscard(
                      p,
                      parseInt(event.currentTarget.dataset.id!),
                      parseInt(draggedElement!.dataset.discardimgid!),
                    );
                  }
                }
              }}
            >
              {cellContent}
              {this.props.G.cells[Math.floor(id / 16)][
                id - Math.floor(id / 16) * 16
              ] === null ? null : (
                <div
                  className="card-ability"
                  hidden={
                    this.props.G.cells[Math.floor(id / 16)][
                      id - Math.floor(id / 16) * 16
                    ]?.isEndGameScoringActivated === false
                      ? false
                      : true
                  }
                >
                  {
                    this.props.G.cells[Math.floor(id / 16)][
                      id - Math.floor(id / 16) * 16
                    ]?.instantAbility
                  }
                </div>
              )}
            </td>,
          );
        }
        const tileLeft = this.props.G.scoringTiles[p][`left`][i];
        rows.push(
          <tr key={`row-left-${p}-${i}`}>
            <th
              className={`thead thead-left ${this.props.G.scoringTiles[p][`left`][i][`success`] === true ? `success-true` : `success-false`}`}
            >
              <span className="actionTilesLeft">
                {this.props.G.actionTiles[p][`left`][i]}
              </span>
              <hr />
              <span className="scoringTilesLeft">
                {tileLeft.success === false ? (
                  <>
                    {tileLeft[`numbers`].toString()}
                    <hr />
                    <span className="inactive">
                      {tileLeft[`bonus`][`number`]},{" "}
                      {tileLeft[`bonus`][`symbol`] === `Круг`
                        ? `○`
                        : tileLeft[`bonus`][`symbol`] === `Многоугольник`
                          ? `⬠`
                          : tileLeft[`bonus`][`symbol`] === `Квадрат`
                            ? `□`
                            : tileLeft[`bonus`][`symbol`] === `Треугольник`
                              ? `△`
                              : ``}
                      , {tileLeft[`bonus`][`color`]}
                    </span>
                  </>
                ) : tileLeft.successBonus === false ? (
                  <>
                    {tileLeft[`bonus`][`number`]},{" "}
                    {tileLeft[`bonus`][`symbol`] === `Круг`
                      ? `○`
                      : tileLeft[`bonus`][`symbol`] === `Многоугольник`
                        ? `⬠`
                        : tileLeft[`bonus`][`symbol`] === `Квадрат`
                          ? `□`
                          : tileLeft[`bonus`][`symbol`] === `Треугольник`
                            ? `△`
                            : ``}
                    , {tileLeft[`bonus`][`color`]}
                  </>
                ) : null}
              </span>
            </th>
            {cells}
          </tr>,
        );
      }
      const personalObjectiveRows = [];
      for (
        let i = 0;
        i < Math.ceil(this.props.G.personalObjectiveTiles[p].length / 5);
        i++
      ) {
        const personalObjectiveCells = [];
        for (let j = 0; j < 5; j++) {
          const id = i * 5 + j;
          personalObjectiveCells.push(
            <td
              key={`personal-objective-${p}-${id}`}
              className={`personal-objectives-cell ${this.props.G.personalObjectiveTiles[p][id]?.isDone === true ? `success-true` : `success-false`} ${this.props.G.personalObjectiveTiles[p][id]?.personalObjectiveActivated === true ? `activated-true` : `activated-false`}`}
              onClick={() =>
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `personalObjectiveActivated`
                  ? this.props.moves.PersonalObjectiveActivated(p, id)
                  : this.props.ctx.activePlayers?.[
                        this.props.ctx.currentPlayer
                      ] === `swapObjective` &&
                      this.props.G.personalObjectiveTiles[p][id]
                        .personalObjectiveActivated === false
                    ? this.props.moves.SwapObjective(p, id)
                    : undefined
              }
            >
              {this.props.G.personalObjectiveTiles[p][id]?.description}
              <hr />
              {this.props.G.personalObjectiveTiles[p][id]?.score}
              <hr />
              {this.props.G.personalObjectiveTiles[p][id]?.winners.toString()}
            </td>,
          );
        }
        personalObjectiveRows.push(
          <tr
            key={`personal-objective-row-${p}-${i}`}
            className="personal-objectives"
          >
            {personalObjectiveCells}
          </tr>,
        );
      }
      tables.push(
        <div key={`table-${p}`} className="player">
          <table>
            <tbody>{rows}</tbody>
          </table>
          <div>
            <table>
              <tbody>
                <tr>
                  <th className="personal-objectives-desc">Личные цели:</th>
                </tr>
              </tbody>
            </table>
          </div>
          <div>
            <table>
              <tbody>{personalObjectiveRows}</tbody>
            </table>
          </div>
        </div>,
      );
    }
    const marketCells = [];
    for (let m = 0; m < 4; m++) {
      marketCells.push(
        <td
          key={`market-${m}`}
          className="market-cell"
          data-marketid={m}
          onDragOver={(event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
          }}
          onDrop={(event) => {
            {
              event.preventDefault();
              const dataId = event.dataTransfer.getData("text/plain");
              const draggedElement = document.getElementById(dataId);
              if (
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `swapMarket`
              ) {
                this.props.moves.SwapMarket(
                  this.props.ctx.currentPlayer,
                  parseInt(draggedElement!.dataset.id!),
                  parseInt(event.currentTarget.dataset.marketid!),
                );
              }
            }
          }}
        >
          <img
            draggable={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `chooseMarketCard`
                ? true
                : this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `swapMarket`
                  ? true
                  : false
            }
            data-marketimgid={m}
            id={`market${m}`}
            className="market-img"
            src={this.props.G.market[m].url}
            onDragStart={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `chooseMarketCard` ||
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `swapMarket`
                ? (event) => {
                    event.dataTransfer.setData(
                      "text/plain",
                      event.currentTarget.id,
                    );
                    event.dataTransfer.effectAllowed = "move";
                  }
                : undefined
            }
            onClick={() =>
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `repeatMarketCard`
                ? this.props.G.market[m].instantAbility !== `repeatMarketCard`
                  ? this.props.moves.RepeatMarketCard(
                      this.props.ctx.currentPlayer,
                      m,
                    )
                  : undefined
                : undefined
            }
          />
          <div
            className="card-ability"
            hidden={
              this.props.G.market[m].isEndGameScoringActivated === false
                ? false
                : true
            }
          >
            {this.props.G.market[m].instantAbility}
          </div>
        </td>,
      );
    }
    const discardCells = [];
    for (let i = 0; i < this.props.G.discardCards.length; i++) {
      discardCells.push(
        <td
          key={`discard-cell-${i}`}
          className={`discard-cell`}
          data-discardid={i}
          onDragOver={(event) => {
            event.preventDefault();
            event.dataTransfer.dropEffect = "move";
          }}
          onDrop={(event) => {
            {
              event.preventDefault();
              const dataId = event.dataTransfer.getData("text/plain");
              const draggedElement = document.getElementById(dataId);
              if (
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `swapChosenDiscard`
              ) {
                this.props.moves.SwapChosenDiscard(
                  this.props.ctx.currentPlayer,
                  parseInt(draggedElement!.dataset.id!),
                  parseInt(event.currentTarget.dataset.discardid!),
                );
              }
            }
          }}
        >
          <img
            src={this.props.G.discardCards[i]?.url}
            id={`discard${i}`}
            className="discard-img"
            data-discardimgid={i}
            draggable={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `swapChosenDiscard`
                ? true
                : false
            }
            onClick={() =>
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `repeatChosenDiscardCard`
                ? this.props.moves.RepeatChosenDiscardCard(
                    this.props.ctx.currentPlayer,
                    i,
                  )
                : undefined
            }
            onDragStart={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `swapChosenDiscard`
                ? (event) => {
                    event.dataTransfer.setData(
                      "text/plain",
                      event.currentTarget.id,
                    );
                    event.dataTransfer.effectAllowed = "move";
                  }
                : undefined
            }
          />
          <div className="card-ability">
            {this.props.G.discardCards[i].instantAbility}
          </div>
        </td>,
      );
    }
    const scoreCells = [];
    for (let s = 0; s < this.props.ctx.numPlayers; s++) {
      scoreCells.push(
        <td key={`score-${s}`} className="score-cell">
          Игрок {s + 1}:{" "}
          <span className="score-number">{this.props.G.score[s]}</span>
        </td>,
      );
    }
    const objectiveCells = [];
    const objectiveTiles = this.props.G.objectiveTiles;
    const objectiveDeckContent = (
      <>
        Целей:
        <span> {this.props.G.allObjectiveTiles.length}</span>
        <hr />
        Сброс: {this.props.G.discardObjectives.length}
      </>
    );
    for (let o = 0; o < objectiveTiles.length; o++) {
      objectiveCells.push(
        <td
          key={`objective-${o}`}
          className={`objective-cell ${this.props.G.objectiveTiles[o].isDone === true ? `success-true` : `success-false`}`}
        >
          {this.props.G.objectiveTiles[o].description}
          <hr />
          {this.props.G.objectiveTiles[o].score}
          <hr />
          {this.props.G.objectiveTiles[o].winners.toString()}
        </td>,
      );
    }
    let mainDeckContent;
    if (
      this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
        `placeTopDeckCard` ||
      (this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
        `repeatTopDeckCard` &&
        this.props.G.topDeckCard !== null) ||
      (this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
        `repeatRandomDiscardCard` &&
        this.props.G.topDeckCard !== null)
    ) {
      mainDeckContent = (
        <>
          <img
            draggable={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `placeTopDeckCard`
                ? true
                : false
            }
            id="market-topDeck-img"
            className="market-topDeck-img"
            src={this.props.G.topDeckCard?.url}
            onDragStart={
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `placeTopDeckCard`
                ? (event) => {
                    event.dataTransfer.setData(
                      "text/plain",
                      event.currentTarget.id,
                    );
                    event.dataTransfer.effectAllowed = "move";
                  }
                : undefined
            }
            onClick={() =>
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `repeatTopDeckCard`
                ? this.props.moves.RepeatTopDeckCard(
                    this.props.ctx.currentPlayer,
                  )
                : this.props.ctx.activePlayers?.[
                      this.props.ctx.currentPlayer
                    ] === `repeatRandomDiscardCard`
                  ? this.props.moves.RepeatRandomDiscardCard(
                      this.props.ctx.currentPlayer,
                    )
                  : undefined
            }
          />
          <div className="card-ability">
            {this.props.G.topDeckCard?.instantAbility}
          </div>
        </>
      );
    } else {
      const colors = [`Желтый`, `Синий`, `Зеленый`, `Красный`, `Оранжевый`];
      const numbers = [1, 2, 3, 4];
      const symbols = [`Круг`, `Многоугольник`, `Квадрат`, `Треугольник`];
      let penaltyResetNumber = 2;
      numbers.forEach((number) => {
        const length = this.props.G.market.filter(
          (card) => card.number === number,
        ).length;
        if (length === 4) {
          penaltyResetNumber = 0;
        } else if (length === 3) {
          if (penaltyResetNumber === 2) {
            penaltyResetNumber = 1;
          }
        } else {
          if (penaltyResetNumber === 2) {
            penaltyResetNumber = 2;
          }
        }
      });
      let penaltyResetColor = 2;
      colors.forEach((color) => {
        const length = this.props.G.market.filter(
          (card) => card.color === color,
        ).length;
        if (length === 4) {
          penaltyResetColor = 0;
        } else if (length === 3) {
          if (penaltyResetColor === 2) {
            penaltyResetColor = 1;
          }
        } else {
          if (penaltyResetColor === 2) {
            penaltyResetColor = 2;
          }
        }
      });
      let penaltyResetSymbol = 2;
      symbols.forEach((symbol) => {
        const length = this.props.G.market.filter(
          (card) => card.symbol === symbol,
        ).length;
        if (length === 4) {
          penaltyResetSymbol = 0;
        } else if (length === 3) {
          if (penaltyResetSymbol === 2) {
            penaltyResetSymbol = 1;
          }
        } else {
          if (penaltyResetSymbol === 2) {
            penaltyResetSymbol = 2;
          }
        }
      });
      const penaltyReset = Math.min(
        penaltyResetNumber,
        penaltyResetColor,
        penaltyResetSymbol,
      );
      mainDeckContent = (
        <>
          Карт:
          <span> {this.props.G.tiles.length}</span>
          <hr />
          <span className="topdeck">
            <button
              className="topdeck-button"
              disabled={
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `chooseMarketCard`
                  ? this.props.G.topDeckCounter === 0
                    ? false
                    : true
                  : true
              }
              onClick={() =>
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `chooseMarketCard`
                  ? this.props.moves.GetTopDeckCard(
                      this.props.ctx.currentPlayer,
                    )
                  : undefined
              }
            >
              Взять верхнюю
            </button>
          </span>
          <hr />
          <span className="reset">
            <button
              className="reset-button"
              disabled={
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `chooseMarketCard`
                  ? this.props.G.resetCounter === 1
                    ? false
                    : true
                  : true
              }
              onClick={() =>
                this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `chooseMarketCard`
                  ? this.props.moves.ResetMarket(
                      this.props.ctx.currentPlayer,
                      penaltyReset,
                    )
                  : undefined
              }
            >
              Сбросить за + {penaltyReset} штраф(а)
            </button>
          </span>
          <hr />
          Сброс:
          <span className="discarded-deck-size">
            {" "}
            {this.props.G.discardCards.length}
          </span>
        </>
      );
    }
    return (
      <main>
        <div className="top-section-main">
          <div className="top-section">
            <div className="score">
              <table>
                <tbody>
                  <tr>
                    <th className="scoring">Счет:</th>
                    {scoreCells}
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="market">
              <table>
                <tbody>
                  <tr>
                    <th className="main-deck">{mainDeckContent}</th>
                    {marketCells}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
          <div className="top-section">
            <div className="objective-top-main">
              <table>
                <tbody>
                  <tr>
                    <th className="objective-top">Цели на игру:</th>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="objectives">
              <table>
                <tbody>
                  <tr>
                    <th className="objectives-deck">{objectiveDeckContent}</th>
                    {objectiveCells}
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <div
          className="discardOpen"
          hidden={
            (this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
              `repeatChosenDiscardCard` ||
              this.props.ctx.activePlayers?.[this.props.ctx.currentPlayer] ===
                `swapChosenDiscard`) &&
            this.props.G.openDiscardCards === true
              ? false
              : true
          }
        >
          <table>
            <tbody>
              <tr>{discardCells}</tr>
            </tbody>
          </table>
        </div>
        <div className="tables">{tables}</div>
      </main>
    );
  }
}
