class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {

        //outer loop starts one ahead of j
        for (let i = 1; i < nums.length; i++) {
            const newArr = [];
            // inner loop starts one behind i 
            for (let j = 0; j < nums.length; j++) {
                // if nums i and j equal to target then push them into the the newArr 
                if (nums[i] + nums[j] == target && i !== j) {
                    newArr.push(j, i);
                    return newArr
                }
            }

        }
    }
}
