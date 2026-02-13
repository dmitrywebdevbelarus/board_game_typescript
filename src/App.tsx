import { Client } from 'boardgame.io/react';
import { GameBoard } from './Board';
import { BoardGame } from './Game';

const App = Client({
    game: BoardGame,
    board: GameBoard,
    numPlayers: 1,
});

export default App;
