class Solution:
    def maxContainers(self, n: int, w: int, maxWeight: int) -> int:
        # limited both by the number of cells and by the weight capacity
        return min(n * n, maxWeight // w)
