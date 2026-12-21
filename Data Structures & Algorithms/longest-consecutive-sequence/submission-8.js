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
            // check if there is a number exactly one smaller than currentNum, if so continue bc were in a streak
            if (set.has(num - 1)) continue;

            // identify beginning of sequence, count it as first ele
            let currentStreak = 1;
            // looks for next consecutive number
            while(set.has(num + 1)) {
                currentStreak++
                num++
            }

            streak = Math.max(streak, currentStreak);

        }


        return streak;

    }
}
