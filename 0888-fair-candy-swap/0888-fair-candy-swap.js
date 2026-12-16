/**
 * @param {number[]} aliceSizes
 * @param {number[]} bobSizes
 * @return {number[]}
 */
var fairCandySwap = function(aliceSizes, bobSizes) {
    let sum1 = 0
    let sum2 = 0

    for(let i = 0; i<aliceSizes.length; i++){
        sum1 += aliceSizes[i]
    }

    for(let j = 0; j<bobSizes.length; j++){
        sum2 += bobSizes[j]
    }

    let diff = (sum1 - sum2) / 2

    for(let i = 0; i<aliceSizes.length; i++){
        for(let j = 0; j<bobSizes.length; j++){
            if(aliceSizes[i] - bobSizes[j] === diff){
                return [aliceSizes[i],bobSizes[j]]
            }
        }
    }
};