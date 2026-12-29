function createCell()
{
    let value = '*';

    const getValue = () => value;
    const setValue = (newValue) => value = newValue;
    const resetValue = () => value = '*';

    return { getValue, setValue, resetValue };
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
    const resetCell = (x, y) => board[x][y].resetValue();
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
    const reset = () =>
    {
        for (let i = 0; i < 3; ++i)
        {
            for (let j = 0; j < 3; ++j)
            {
                resetCell(i, j);
            }
        }
    }

    initialize();

    return { getCell, setCell, display, reset };
}

function createPlayer(name, symbol)
{
    const getName = () => name;
    const getSymbol = () => symbol;

    return { getName, getSymbol };
}

function createGame(firstPlayerName = "Cat", secondPlayerName = "Cod")
{
    const NO_WINNER = 0;

    let round = 0;
    let winner = null;

    const board = createGameBoard();
    const firstPlayer = createPlayer(firstPlayerName, 'X');
    const secondPlayer = createPlayer(secondPlayerName, 'O');
 
    const getAvailableCellCoordinates = (playerName) =>
    {
        let position = getCellCoordinates(playerName);

        while (!isCellAvailable(position.x, position.y))
        {
            console.error("Coordinates that you've entered are unavailable. Please try again!")
            position = getCellCoordinates(playerName);
        }

        return position;
    }
    const getCellCoordinates = (playerName) =>
    {
        const x = getCellCoordinate(playerName, 'X');
        const y = getCellCoordinate(playerName, 'Y');

        return { x, y };
    }
    const getCellCoordinate = (playerName, coordinateName) =>
    {
        const enterCoordinateMessage = `Player "${playerName}" please enter the ${coordinateName} coordinate: `;
        let coordinate = prompt(enterCoordinateMessage);

        while(!isValidCoordinate(coordinate))
        {
            console.error(`Value: ${coordinate} is not a valid board coordinate. Please try again!`);
            coordinate = prompt(enterCoordinateMessage);
        }

        return +coordinate;
    }
    const isValidCoordinate = (coordinate) =>
    {
        const validValues = ["0" , "1", "2"];

        return validValues.includes(coordinate);
    }
    const isCellAvailable = (x, y) => 
    {
        return board.getCell(x, y) === '*';
    }

    const announceMove = (player) =>
    {
        console.log(`****** Player "${player.getName()}" is making a move ******`);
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
        else if (round >= 5)
        {
            winner = NO_WINNER;
        }

    }
    const hasGenericTraversalMatch = (failureCondition) =>
    {
        for (let i = 0; i < 3; ++i)
        {
            let hasMatch = true;

            for (let j = 0; j < 3; ++j)
            {
                if (failureCondition(i,j))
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
        if (hasGenericTraversalMatch((i, j) => board.getCell(i, j) != symbol))
        {
            return true;
        }
        return false;
    }
    const hasColumnMatch = (symbol) =>
    {
        if (hasGenericTraversalMatch((i, j) => board.getCell(j, i) != symbol))
        {
            return true;
        }
        return false;
    }
    const hasDiagonalMatch = (symbol) =>
    {
        if (hasMainDiagonalMatch(symbol) || hasSecondaryDiagonalMatch(symbol))
        {
            return true;
        }
        return false;
    }
    const hasGenericDiagonalMatch = (failureCondition) =>
    {
        let hasMatch = true;

        for (let i = 0; i < 3; ++i)
        {
            if (failureCondition(i))
            {
                hasMatch = false;
                break;
            }
        }

        return hasMatch;
    }
    const hasMainDiagonalMatch = (symbol) =>
    {
        if (hasGenericDiagonalMatch((i) => board.getCell(i, i) != symbol))
        {
            return true;
        }
        return false;
    }
    const hasSecondaryDiagonalMatch = (symbol) =>
    {
        if (hasGenericDiagonalMatch((i) => board.getCell(i, 2 - i) != symbol))
        {
            return true;
        }
        return false;
    }
    const tryMakeMove = (player) =>
    {
        if (winner != null)
        {
            return;
        }

        announceMove(player);
        const position = getAvailableCellCoordinates(player.getName());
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
        board.display();
        while (winner === null)
        {
            playRound();
        }
    }
    const announceResults = () =>
    {
        if (winner === NO_WINNER)
        {
            console.log("It is a draw! Better luck next time!");
        }
        else
        {
            console.log(`Congratulations! Player: "${winner}" has won the game in ${round} rounds.`);
        }
    }
    const isRestartRequired = () =>
    {
        const answer = getRestartAnswer();
        if (answer === "y")
        {
            return true;
        }
        return false;
    }
    const getRestartAnswer = () =>
    {
        const answer = getUncheckedRestartAnswer();
        while(true)
        {
            if (isAnswerFormatCorrect(answer))
            {
                break;
            }
            else
            {
                console.error("Please enter your answer in correct format: y/n");
            }
            answer = getUncheckedRestartAnswer();
        }

        return answer;
    } 
    const getUncheckedRestartAnswer = () => prompt("Do you want to play again? (y/n):").toLowerCase();
    const isAnswerFormatCorrect = (answer) => answer === "y" || answer === "n";
    const resetGame = () =>
    {
        winner = null;
        round = 0;
        board.reset();
    }
    const run = () =>
    {
        while (true)
        {
            playGame();
            announceResults();
            if (isRestartRequired())
            {
                resetGame();
            }
            else
            {
                break;
            }
        }
    }
    
    return { run };
}

const game = createGame();
game.run();