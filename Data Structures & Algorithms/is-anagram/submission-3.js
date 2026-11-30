class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        // return false if they are not

        // store the resulting sorted strings in tPieces and sPieces
        const sPieces = s.split("").sort().join("");
        // .sort() to convert anagram into identical bc anagram have same character and character frequency
        const tPieces = t.split("").sort().join("");
        if (sPieces.length !== tPieces.length) return false;

        return sPieces == tPieces;
    }
}
