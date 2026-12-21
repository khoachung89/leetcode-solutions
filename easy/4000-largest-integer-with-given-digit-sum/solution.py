class Solution:
    def largestInteger(self, n: int, s: int) -> int:
        if s > 9 * n:
            return -1
        # Use all n digits and put as many 9s as possible at the front.
        result = 0
        for _ in range(n):
            digit = min(9, s)
            result = result * 10 + digit
            s -= digit
        return result
