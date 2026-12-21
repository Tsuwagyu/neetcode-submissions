class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {

        // remove duplicates! hash set

        let set = new Set(nums);
        let streak = 0;

        for (let num of set) {
            if (set.has(num - 1)) continue;
            let currentStreak = 1;

            while(set.has(num + 1)) {
                currentStreak++
                num++
            }

            streak = Math.max(streak, currentStreak);

        }


        return streak;

    }
}
