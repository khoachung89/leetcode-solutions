class Solution:
    def sumOfNumberAndReverse(self, num: int) -> bool:
        # A valid k satisfies k + reverse(k) = num; checking every k from
        # num // 2 up to num covers all of them (see solution.md).
        for k in range(num // 2, num + 1):
            r, x = 0, k
            while x:
                r = r * 10 + x % 10
                x //= 10
            if k + r == num:
                return True
        return False
