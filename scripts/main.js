function createCell()
{
    let value = 0;

    const getValue = () => value;
    const setValue = (newValue) => { value = newValue };

    return { getValue, setValue };
}

function createGameBoard()
{
    const board = [];

    const initialize = () =>
    {
        for (let i = 0; i < 4; ++i)
        {
            board[i] =[];
            for (let j = 0; j < 4; ++j)
            {
                board[i].push(createCell());
            }
        }
    }
}