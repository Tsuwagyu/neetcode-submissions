class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        
        let hashMap = new Map();

        let sortedStrs = strs.map(word => word.split("").sort().join(""));

        for (let i = 0; i <strs.length; i++) {
            // key for current word
            let sortedWord = sortedStrs[i];
            // value for current word
            let currentWord = strs[i];

            if (hashMap.has(sortedWord)) {
                hashMap.get(sortedWord).push(currentWord);
            }

            else {
                hashMap.set(sortedWord, [currentWord]);
            }

        }

        return Array.from(hashMap.values());
    }
}
