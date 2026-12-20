class Solution:
    def minimumOneBitOperations(self, n: int) -> int:
        # The operations walk the Gray code sequence, so the answer is the index of n in it:
        # the inverse Gray code, n ^ (n >> 1) ^ (n >> 2) ^ ...
        ans = 0
        while n:
            ans ^= n
            n >>= 1
        return ans
