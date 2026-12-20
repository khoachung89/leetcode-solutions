class Solution:
    def reverse(self, x: int) -> int:
        INT_MAX = 2**31 - 1
        sign = -1 if x < 0 else 1
        x = abs(x)
        result = 0
        while x:
            digit = x % 10
            x //= 10
            # Check before appending the digit so we never leave the 32-bit range.
            if result > INT_MAX // 10 or (result == INT_MAX // 10 and digit > 7):
                return 0
            result = result * 10 + digit
        return sign * result
