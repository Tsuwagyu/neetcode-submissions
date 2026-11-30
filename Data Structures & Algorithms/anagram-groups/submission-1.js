class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        // hashmap because a key can identify anagram grouping and values store original words belonging to the group
        const hashMap = new Map();
        // normalize the strings, so a word like act would be act, but bat, would be abt
        const normalizedStrs = strs.map(word => word.split("").sort().join(""));
        // loop through the original strs array
        for (let i = 0; i < strs.length; i++) {

            // gets placed inside the group array to preserve the word in strs
            const originalWord = strs[i];

            // normalizedWord becomes the HashMap key to identify which group the word belongs to
            const normalizedWord = normalizedStrs[i];


            // .has(normalizedWord) tells us if the group exists or not
            if (hashMap.has(normalizedWord)) {
                // .get(normalizedWord) retrieves the array from hashmap and pushes the originalWord into it
                hashMap.get(normalizedWord).push(originalWord);
            }

            else {
                // create a new group composed of the normalizedWord key containing a new array with the originalWord inside it
                hashMap.set(normalizedWord, [originalWord]);
            }


        }
        // return an array of the values only in the hashmap and return it
        return Array.from(hashMap.values());
    }
}
