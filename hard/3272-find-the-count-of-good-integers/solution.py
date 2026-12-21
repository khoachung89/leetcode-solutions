class Solution:
    def countGoodIntegers(self, n: int, k: int) -> int:
        fact = [1] * (n + 1)
        for i in range(1, n + 1):
            fact[i] = fact[i - 1] * i

        # every k-palindromic n-digit number is built from its first half
        half = (n + 1) // 2
        seen = set()
        for left in range(10 ** (half - 1), 10**half):
            s = str(left)
            pal = s + s[::-1][n % 2 :]
            if int(pal) % k == 0:
                seen.add("".join(sorted(pal)))  # the digit multiset is what matters

        total = 0
        for key in seen:
            counts = [0] * 10
            for ch in key:
                counts[ord(ch) - 48] += 1
            # arrangements of this multiset whose first digit is not zero
            denom = 1
            for c in counts:
                denom *= fact[c]
            total += (n - counts[0]) * fact[n - 1] // denom
        return total
