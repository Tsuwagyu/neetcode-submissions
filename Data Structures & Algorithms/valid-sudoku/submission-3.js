class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const set = new Set();
        const b = board.length;

        for (let i = 0; i < b ; i++) {
            // horizontal check
            for (let j = 0; j < b; j++) {
                // board[i] selects the row, board[i][j] selects the cell in that row
                let cell = board[i][j];

                if (cell === ".") continue;

                if (set.has(cell)) return false

                set.add(cell);

            }
            set.clear();

            for (let k = 0; k < b; k++) {
                let cell = board[k][i];
                if (cell === ".") continue;
                if (set.has(cell)) return false;
                set.add(cell);

            }
            set.clear();

 
        }

        for (let i = 0; i < b; i += 3) {
            for (let j = 0; j < b; j+=3) {

                for (let k = i; k < i + 3; k++) {
                    for (let l = j; l < j + 3; l++) {
                        let cell = board[k][l];
                        if (cell === ".") continue;
                        if(set.has(cell)) return false;

                        set.add(cell);
                    
                    }
                }

                set.clear();

            }
        }  
        return true;
    }
}
