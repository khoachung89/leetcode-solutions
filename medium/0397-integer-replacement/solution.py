class Solution:
    def integerReplacement(self, n: int) -> int:
        steps = 0
        while n != 1:
            if n % 2 == 0:
                n //= 2
            elif n == 3 or n % 4 == 1:
                n -= 1  # ...01: subtracting leaves more trailing zeros
            else:
                n += 1  # ...11: adding clears a run of ones
            steps += 1
        return steps
