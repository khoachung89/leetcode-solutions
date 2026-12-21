class Solution:
    def numberOfChild(self, n: int, k: int) -> int:
        period = 2 * (n - 1)  # one trip to the end and back
        r = k % period
        return r if r < n else period - r
