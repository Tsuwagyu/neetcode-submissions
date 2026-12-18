class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        // hashset init
        const set = new Set();
        // we have fixed board, so 2 loops isnt a problem for performance
        for (let i = 0; i < board.length; i++) {
            for (let j = 0; j < board[i].length; j++) {
                const cell = board[i][j];

                if(cell === ".") continue;

                const row = `row: ${i}, cell:${cell}`;
                const col = `col: ${j}, cell:${cell}`;
                
                const boxNum = 3 * Math.floor(i / 3) + Math.floor(j / 3);
                const box = `boxNumber: ${boxNum}, ${cell}`;

                if (set.has(row) || set.has(col) || set.has(box)) {
                    return false;
                }
                set.add(row).add(col).add(box);
            }
        }

        return true;
    }
}
