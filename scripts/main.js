function createCell()
{
    let value = 0;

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
    const getBoard = () => board;
    const getCell = (row, column) => board[row][column].getValue();
    const setCell = (row, column, value) => board[row][column].setValue(value);
    const printBoard = () =>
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

    return { getBoard, getCell, setCell, printBoard };
}

const board = createGameBoard();
board.setCell(1, 1, 1);
board.printBoard();