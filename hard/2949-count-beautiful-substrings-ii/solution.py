from collections import defaultdict


class Solution:
    def beautifulSubstrings(self, s: str, k: int) -> int:
        # A substring of length L is beautiful when vowels == consonants == L/2
        # and (L/2)^2 is divisible by k, i.e. L/2 is a multiple of d, the smallest
        # positive integer with d*d % k == 0. So L must be a multiple of 2d.
        d = 1
        while (d * d) % k != 0:
            d += 1
        step = 2 * d
        vowels = set("aeiou")
        seen = defaultdict(int)  # (balance, prefix index mod step) -> count
        balance = 0
        seen[(0, 0)] = 1
        total = 0
        for i, ch in enumerate(s, 1):
            balance += 1 if ch in vowels else -1
            key = (balance, i % step)
            total += seen[key]
            seen[key] += 1
        return total
