class Solution:
    def findKthBit(self, n: int, k: int) -> str:
        # S_n = S_{n-1} + "1" + reverse(invert(S_{n-1})), length 2^n - 1
        flip = False
        while n > 1:
            mid = 1 << (n - 1)
            if k == mid:
                return "0" if flip else "1"
            if k > mid:
                k = (1 << n) - k  # mirror into the left half
                flip = not flip
            n -= 1
        return "1" if flip else "0"  # S_1 = "0"
