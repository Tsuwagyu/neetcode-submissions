class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {

        // array with count characters of each string
        let charCount = strs.map(str => str.length);
        let resultingString = "";
        let delimiter = "#"


        for (let i = 0; i < strs.length; i++) {

            resultingString += charCount[i] + delimiter + strs[i];

            
        }

        return resultingString;


    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let results = [];
        let i = 0;

        // i loops through the encoded word
        while (i < str.length) {
            // j = i bc it points to the beginning of the current encoded word, j starts there
            let j = i;
            // j loop searches for delimiter
            while (str[j] !== "#") { 
                j++
            }

            let wordLength = str.slice(i, j);
            let wordLengthConvertedToNum = Number(wordLength);

            let startOfWord = j + 1;
            let endOfWord = startOfWord + wordLengthConvertedToNum;

            let slicedWord = str.slice(startOfWord, endOfWord);
            results.push(slicedWord);

            i = endOfWord;





        }

        return results;


    }
}
