/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {
    // let count = 0
    // let sum = 0

    // for(let i = 0; i<nums.length; i++){
    //     if(count === 0){
    //         sum = nums[i]
    //     }
    //     if(nums[i] === sum){
    //         count++
    //     }else{
    //         count--
    //     }
    // }
    // return sum

    const map = new Map()

    for(let number of nums){
        map.set(number,(map.get(number) || 0) +1)
    }

    for(let [key,value] of map){
        if(value > nums.length / 2) return key
    }

};