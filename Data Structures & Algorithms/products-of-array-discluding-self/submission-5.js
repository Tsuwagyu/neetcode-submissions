class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const n = nums.length;

        // both pref and post are for the size of n spaces
        // having these outside lets us access them outside of the loops as well
        const pref = new Array(n);
        const post = new Array(n);
        const result = new Array(n);
        pref[0] = 1;
        post[n - 1] = 1;

        // prefix = everything to the left of i
        for (let i = 1; i < n; i++) {
            pref[i] = pref[i - 1] * nums[i - 1];
        }  
        // postfix = everything to the right of i
        for (let i = n - 2; i >= 0; i--) {
            post[i] = post[i + 1] * nums[i + 1];
        }
        // get product for each position in results array until we reach the end of the array
        for (let i = 0; i < n; i++) {
            result[i] = pref[i] * post[i];
        }

        return result;


    }
}
