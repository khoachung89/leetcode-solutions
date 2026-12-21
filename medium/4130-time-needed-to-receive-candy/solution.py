class Solution:
    def candyDistribution(self, numAdults: int, numChildren: int) -> int:
        adults = numAdults
        children = numChildren + 1  # Bob is the last child
        time = 0
        while True:
            # Candies left over by the adults' queue go to the children.
            child_share = 8 + max(0, 4 - adults)
            if children <= child_share:  # Bob is within reach of this bag
                return time
            adult_share = 4 + max(0, 8 - children)
            adults -= min(adults, adult_share)
            children -= child_share
            time += 5
