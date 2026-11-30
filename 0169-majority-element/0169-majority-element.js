/**
 * @param {number[]} nums
 * @return {number}
 */
var majorityElement = function(nums) {

    let count = 0;
    let me = null;

    for(let i = 0; i<nums.length; i++){
        if(count == 0){
            me = nums[i]
        }
        if(me === nums[i]){
            count++
        }else{
            count--
        }
    }
    return me
};