/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findDuplicates = function(nums) {
    const set = new Set()
    let result = []

    for(let i = 0; i<nums.length; i++){
        if(set.has(nums[i])){
            result.push(nums[i])
        }else{
            set.add(nums[i])
        }
    }
    return result
};