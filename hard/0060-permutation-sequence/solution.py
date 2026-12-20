class Solution:
    def getPermutation(self, n: int, k: int) -> str:
        digits = [str(d) for d in range(1, n + 1)]
        fact = [1] * n  # fact[i] = i!
        for i in range(1, n):
            fact[i] = fact[i - 1] * i
        k -= 1  # switch to a 0-based rank
        result = []
        for pos in range(n - 1, -1, -1):
            # Each choice of the leading digit covers pos! permutations of the rest.
            index, k = divmod(k, fact[pos])
            result.append(digits.pop(index))
        return "".join(result)
