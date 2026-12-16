class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const hashSet = new Set();

        // main loop to go through the board
        for (let i = 0; i < board.length; i++) {
            // nested loop to check each cell horizontally
            for (let j = 0; j < board[i].length; j++) {
                const cell = board[i][j];

                if (cell === ".") {
                    continue;
                }

                if (hashSet.has(cell)) {
                    return false;
                }

                hashSet.add(cell);
            }

            hashSet.clear();

            // nested loop to check each cell vertically

            for (let k = 0; k < board.length; k++) {
                const cell = board[k][i];

                if (cell === ".") {
                    continue;
                }

                if (hashSet.has(cell)) {
                    return false;
                }
                hashSet.add(cell);
            }

            hashSet.clear();

        }

        // nested loop to check 3x3 

        for (let i = 0; i < board.length; i += 3) {
            for (let j = 0; j < board.length; j+= 3) {
                // move vertically inside the column of the 3x3
                hashSet.clear();
                for (let k = i; k < i + 3; k++) {
                    // move horizontally through each cell in the 3x3
                    for (let l = j; l < j + 3; l++) {
                        // k selects the row, l selects column;
                        const cell = board[k][l]
                        if (cell === ".") continue;
                        if (hashSet.has(cell)) return false;
                        hashSet.add(cell);
                    }
                }
            }

        }

        return true;


    }
}
