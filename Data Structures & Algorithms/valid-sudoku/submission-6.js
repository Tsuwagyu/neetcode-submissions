class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        const set = new Set();

        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board.length; j++) {
                const cell = board[i][j];
                if (cell === ".") continue;

                const row = `row: ${i}, cell: ${cell}`;
                const column = `column: ${j}, cell: ${cell}`;

                // 3x3, determines where sub-box is 
                const boxNumber = 3 * Math.floor(i / 3) + Math.floor(j / 3)
                const box = `boxNumber: ${boxNumber}, cell: ${cell}`;

                if (set.has(row) || set.has(column) || set.has(box)) {
                    return false;
                }

                set.add(row).add(column).add(box);

                
            }

        }

        return true;
    }
    
}
