class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        const hashMap = {};

        let result = false;

        nums.forEach((val) => {
            hashMap[val] ? hashMap[val]++ : (hashMap[val] = 1);
        });

    

        Object.keys(hashMap).forEach((key) => {
        
            if (hashMap[key] > 1) {
                result = true;
                return result;
            }
        });

        return result;
    }
}
