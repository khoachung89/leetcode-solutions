class Solution:
    def checkPowersOfThree(self, n: int) -> bool:
        # Distinct powers of three <=> the base-3 digits of n are only 0 or 1.
        while n > 0:
            if n % 3 == 2:
                return False
            n //= 3
        return True
