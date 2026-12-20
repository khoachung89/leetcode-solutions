class Solution:
    def checkPerfectNumber(self, num: int) -> bool:
        if num <= 1:
            return False
        total = 1  # 1 divides everything; num itself is excluded
        d = 2
        while d * d <= num:
            if num % d == 0:
                total += d
                if d * d != num:
                    total += num // d  # the paired divisor above the square root
            d += 1
        return total == num
