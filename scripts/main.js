function createCell()
{
    let value = '*';

    const getValue = () => value;
    const setValue = (newValue) => value = newValue;

    return { getValue, setValue };
}

function createGameBoard()
{
    const board = [];

    const initialize = () =>
    {
        for (let i = 0; i < 3; ++i)
        {
            board[i] =[];
            for (let j = 0; j < 3; ++j)
            {
                board[i].push(createCell());
            }
        }
    }
    const getCell = (x, y) => board[x][y].getValue();
    const setCell = (x, y, value) => board[x][y].setValue(value);
    const display = () =>
    {
        for (let i = 0; i < 3; ++i)
        {
            const row = {};
            for (let j = 0; j < 3; ++j)
            {
                row[`${j}`] = getCell(i,j);
            }
            console.log(row);
        }
    }

    initialize();

    return { getBoard, getCell, setCell, display };
}

function createPlayer(name, symbol)
{
    const getName = () => name;
    const getSymbol = () => symbol;

    return { getName, getSymbol };
}

function createGame(firstPlayerName = "Cat", secondPlayerName = "Cod")
{
    let round = 0;
    let winner = undefined;
    const board = createGameBoard();
    const firstPlayer = createPlayer(firstPlayerName, 'X');
    const secondPlayer = createPlayer(secondPlayerName, 'O');
 
    const getAvailableCellCoordinates = () =>
    {
        let position = getCellCoordinates();

        while (!isCellAvailable(position.x, position.y))
        {
            alert("Coordinates that you've entered are unavailable. Please try again!")
            position = getCellCoordinates();
        }

        return position;
    }
    const getCellCoordinates = () =>
    {
        const x = getCellCoordinate('X');
        const y = getCellCoordinate('Y');

        return { x, y };
    }
    const getCellCoordinate = (name) =>
    {
        let coordinate = +prompt(`Please enter the ${name} coordinate: `);

        while(!isValidCoordinate(coordinate))
        {
            alert(`Value: ${coordinate} is not a valid board coordinate. Please try again!`);
            coordinate = +prompt(`Please enter the ${name} coordinate: `);
        }

        return coordinate - 1;
    }
    const isValidCoordinate = (coordinate) =>
    {
        return Number.isInteger(coordinate) && coordinate >= 1 && coordinate <= 3;
    }
    const isCellAvailable = (x, y) => 
    {
        return board.getCell(x, y) === '*';
    }

    const announceMove = (player) =>
    {
        console.log(`****** Player "${player.getName()}" is making a move ******`);
        alert(`Player "${player.getName()}" is making a move`)
    }
    const trySetWinner = (player) =>
    {
        if (round < 3)
        {
            return;
        }

        const playerSymbol = player.getSymbol();

        if (hasRowMatch(playerSymbol)    ||
            hasColumnMatch(playerSymbol) || 
            hasDiagonalMatch(playerSymbol))
        {
            winner = player.getName();
        }
    }
    const hasBoardTraversalMatch = (isPresent) =>
    {
        for (let i = 0; i < 3; ++i)
        {
            let hasMatch = true;

            for (let j = 0; j < 3; ++j)
            {
                if (isPresent(i,j))
                {
                    hasMatch = false;
                    break;
                }
            }
            if (hasMatch)
            {
                return true;
            }
        }
        return false;
    }
    const hasRowMatch = (symbol) =>
    {
        for (let i = 0; i < 3; ++i)
        {
            let hasMatch = true;

            for (let j = 0; j < 3; ++j)
            {
                if (board.getCell(i, j) != symbol)
                {
                    hasMatch = false;
                    break;
                }
            }
            if (hasMatch)
            {
                return true;
            }
        }
        return false;
    }
    const hasColumnMatch = (symbol) =>
    {
        for (let j = 0; j < 3; ++j)
        {
            let hasMatch = true;

            for (let i = 0; i < 3; ++i)
            {
                if (board.getCell(i, j) != symbol)
                {
                    hasMatch = false;
                    break;
                }
            }
            if (hasMatch)
            {
                return true;
            }
        }
        return false;
    }
    }
    const hasDiagonalMatch = (symbol) =>
    {
        if (hasMainDiagonalMatch(symbol) || hasSecondaryDiagonalMatch(symbol))
        {
            return true;
        }
        return false;
    }
    const hasMainDiagonalMatch = (symbol) =>
    {
        let hasMatch = true;

        for (let i = 0; i < 3; ++i)
        {
            if (board.getCell(i, i) != symbol)
            {
                hasMatch = false;
                break;
            }
        }

        return hasMatch;
    }
    const hasSecondaryDiagonalMatch = (symbol) =>
    {
        let hasMatch = true;
        for (let i = 0; i < 3; ++i)
        {
            if (board.getCell(i, 2 - i) != symbol)
            {
                hasMatch = false;
                break;
            }
        }

        return hasMatch;
    }
    const tryMakeMove = (player) =>
    {
        if (winner != undefined)
        {
            return;
        }

        announceMove(player);
        const position = getAvailableCellCoordinates();
        board.setCell(position.x, position.y, player.getSymbol());
        board.display();
        trySetWinner(player);
    }
    const playRound = () =>
    {
        ++round;
        tryMakeMove(firstPlayer);
        tryMakeMove(secondPlayer)
    }
    const playGame = () =>
    {
        while (winner == undefined)
        {
            playRound();
        }
    }
    const run = () =>
    {
        while (true)
        {
            playGame();
        }
    }
    
    return { run };
}

const game = createGame();
game.run();