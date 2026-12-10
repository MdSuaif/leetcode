/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var findMaxAverage = function(nums, k) {
   let sum = 0

    for(let i = 0; i<k; i++){
        sum += nums[i]
    }

    let maxsum = sum
    for(let j = k; j<nums.length; j++){
        sum = sum - nums[j - k] + nums[j]

        maxsum = Math.max(maxsum,sum)
    } 
    return maxsum / k
};