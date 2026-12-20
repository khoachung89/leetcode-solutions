class Solution:
    def countEven(self, num: int) -> int:
        count = 0
        for x in range(1, num + 1):
            s = 0
            while x:
                s += x % 10
                x //= 10
            if s % 2 == 0:
                count += 1
        return count
