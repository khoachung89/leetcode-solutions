class Solution:
    def minChanges(self, n: int, k: int) -> int:
        # only 1 -> 0 changes are allowed, so k's ones must already be in n
        if n & k != k:
            return -1
        return bin(n ^ k).count("1")
