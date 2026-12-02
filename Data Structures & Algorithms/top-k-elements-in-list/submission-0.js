class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = new Map();
        let numberFrequency;

        for (let i = 0; i < nums.length; i++) {
            let originalNumber = nums[i];

            if (map.has(originalNumber)) {
                numberFrequency = map.get(originalNumber);
                map.set(originalNumber, numberFrequency + 1);
                // increase frequency of that originalNumber 
            }

            else {
                map.set(originalNumber, 1);
            }


        }

        let entries = Array.from(map);
        entries.sort((a, b) => b[1] - a[1]);

        let result = [];

        for (let i = 0; i < k; i++) {
            result.push(entries[i][0]);
        }

        return result;

    }
}
