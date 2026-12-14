/**
 * @param {number} num
 * @param {number} k
 * @return {number}
 */
var divisorSubstrings = function(num, k) {
    let str = num.toString()

    let line = ""
    let count = 0

    for(let i = 0; i<=str.length-k; i++){

        line = str.substring(i,i+k)

        if(num % line === 0 && line != 0){
            count++
        }
    }
    return count
};