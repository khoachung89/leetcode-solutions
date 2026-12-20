class Solution:
    def rangeBitwiseAnd(self, left: int, right: int) -> int:
        # The answer is the common binary prefix of left and right, followed by zeros.
        shift = 0
        while left != right:
            left >>= 1
            right >>= 1
            shift += 1
        return left << shift
