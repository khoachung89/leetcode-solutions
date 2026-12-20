class Solution:
    def countDigits(self, num: int) -> int:
        count = 0
        x = num
        while x > 0:
            if num % (x % 10) == 0:
                count += 1
            x //= 10
        return count
