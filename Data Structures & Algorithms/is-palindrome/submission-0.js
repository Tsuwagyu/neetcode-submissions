class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let normalizedStr = s.toLowerCase().replace(/[^a-z0-9]/g, "");
        console.log(normalizedStr);

        const reversedStr = normalizedStr.split("").reverse().join("");
        
        if (reversedStr === normalizedStr) {
            return true;
        }

        return false;

    }
}
