class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {

        // we have an array of strs, that need to be grouped in their groupAnagrams

        // hashmap so that a normalized word can be associated with an array of original words

        const hashMap = new Map();

        // normalize strings and put them in their own array that also lines up with original array

        const normalizedStrs = strs.map(word => word.split("").sort().join(""));

        for (let i = 0; i < strs.length; i++) {

            let normalizedWord = normalizedStrs[i];
            let originalWord = strs[i];
            // check if there is an array stored in the hashmap with the current word we're looking at, if there is then push this into that array
            if (hashMap.has(normalizedWord)) {
                hashMap.get(normalizedWord).push(originalWord);
            } else {
                // if no array in hashmap based on the normalizedWord, create one with the word we're currently looking at
                hashMap.set(normalizedWord, [originalWord]);
            }


        }
        // return values as an array from hashmap 
        return Array.from(hashMap.values());

    }
}
