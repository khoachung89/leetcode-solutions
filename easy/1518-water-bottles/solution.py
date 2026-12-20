class Solution:
    def numWaterBottles(self, numBottles: int, numExchange: int) -> int:
        drunk = numBottles
        empty = numBottles
        while empty >= numExchange:
            new = empty // numExchange
            drunk += new
            empty = empty % numExchange + new
        return drunk
