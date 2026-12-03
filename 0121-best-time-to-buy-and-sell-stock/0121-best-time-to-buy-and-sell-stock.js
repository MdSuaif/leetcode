/**
 * @param {number[]} prices
 * @return {number}
 */
var maxProfit = function(prices) {
    let minprice = Infinity
    let maxprofit = 0

    for(let i = 0; i<prices.length; i++){

        let currentPrice = prices[i]

        minprice = Math.min(minprice,currentPrice)

        let profit = currentPrice - minprice

        maxprofit = Math.max(maxprofit,profit)
        
    }
    return maxprofit
};