class Solution:
    def minSteps(self, n: int) -> int:
        steps = 0
        d = 2
        while n > 1:
            while n % d == 0:
                steps += d  # one Copy All plus (d - 1) Pastes multiplies the count by d
                n //= d
            d += 1
        return steps
