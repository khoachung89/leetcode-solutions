class Solution:
    def isDigitorialPermutation(self, n: int) -> bool:
        fact = [1] * 10
        for d in range(1, 10):
            fact[d] = fact[d - 1] * d
        digits = str(n)
        total = sum(fact[int(c)] for c in digits)
        # every arrangement has the same factorial sum, so the only
        # candidate is the number `total` itself
        return sorted(str(total)) == sorted(digits)
