class Solution:
    def twoEggDrop(self, n: int) -> int:
        # With k drops the first egg can split the building into steps of
        # k, k-1, ..., 1 floors, covering k(k+1)/2 floors. Find the smallest such k.
        k = 0
        covered = 0
        while covered < n:
            k += 1
            covered += k
        return k
