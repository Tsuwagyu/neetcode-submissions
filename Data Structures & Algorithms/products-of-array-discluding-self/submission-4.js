class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {

        // prefix + postfix gets rid of having to recalculate the product over and over

        const n = nums.length;

        const prefix = new Array(n);
        const suffix = new Array(n);
        const results = new Array(n);

        // extreme right of prefix will have nothing, prefix first index will be 1 to allow for multiplication
        prefix[0] = 1;
        // extreme left of suffix will have nothing
        suffix[n - 1] = 1;
        // starting at index 1, bc we set index 0 to have value of 1 already, multiply previous number in nums by previous product in prefix
        for (let i = 1; i < n; i++) {
            // calculate everything to the left of i starting at the first value in nums and prefix
            // prefix[i] = first number in nums array * the product
            prefix[i] = nums[i - 1] * prefix[i - 1];
        }
        // starting 2 places from the end of the array because we already have product for the final index 
        for (let i = n - 2; i >= 0; i--) {
            // suffix will have product of everything to the right of i
            // as we decrement from the right to the left, we calculate everything to the right of i
            // until we reach index 0 but also calculate the product for 0  
            suffix[i] = nums[i + 1] * suffix[i + 1];
        }

        for (let i = 0; i < n; i++) {
            // calculate the result by looping over the indeces in nums array
            // get the products to the left and right of i and multiply them to get the product for the current index we're looping over
            results[i]= prefix[i] * suffix[i];
        }

        // once all the loops are finished we return the results 

        return results;

    }
}
