/**
 * @param {number[]} nums
 * @param {number} k
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var rotate = function(nums, k) {
    let res = []

    k = k % nums.length

    for(let i = nums.length-k; i<nums.length; i++){
        res.push(nums[i])
    }
    for(let i = 0; i <= nums.length-k; i++){
        res.push(nums[i])
    }
    for(let i = 0; i<nums.length; i++){
        nums[i] = res[i]
    }
    return nums
};