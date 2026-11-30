class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const map = new Map();

        for (let i = 0; i < nums.length; i++) {
            let remainder = target - nums[i];

            if (map.has(remainder)) {
                let newArr = [];

                newArr.push(map.get(remainder), i);

                return newArr;
            }

            map.set(nums[i], i);


        }



    }
}
