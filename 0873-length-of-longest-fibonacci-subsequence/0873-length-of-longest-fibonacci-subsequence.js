/**
 * @param {number[]} arr
 * @return {number}
 */
var lenLongestFibSubseq = function(arr) {
    let set = new Set(arr)
    let max = 0

    for(let i = 0; i<arr.length; i++){
        for(let j =  i + 1; j<arr.length; j++){
            let a = arr[i]
            let b = arr[j]
            let count = 2

            while(set.has(a + b)){
                let next = a + b

                a = b;
                b = next;

                count++
            }
            if(count > max){
                max = count
            }
        }
    }
    if(max >= 3){
        return max
    }
    return 0
};