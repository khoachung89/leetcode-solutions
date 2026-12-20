class Solution:
    def minPartitions(self, n: str) -> int:
        # Each deci-binary number adds at most 1 to any digit position,
        # so the largest digit is both a lower bound and achievable.
        return int(max(n))
