class Solution:
    def maxBottlesDrunk(self, numBottles: int, numExchange: int) -> int:
        drunk = empty = numBottles  # drink every full bottle at once
        while empty >= numExchange:
            empty -= numExchange  # trade for one full bottle...
            numExchange += 1  # ...and the price goes up
            drunk += 1
            empty += 1  # which we drink right away
        return drunk
