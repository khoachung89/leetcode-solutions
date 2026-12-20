class Solution:
    def minCut(self, s: str) -> int:
        n = len(s)
        # cuts[k] = fewest cuts for the prefix s[0..k-1]; cuts[0] = -1 so a whole-prefix
        # palindrome costs cuts[0] + 1 = 0. Worst case: cut between every character.
        cuts = [k - 1 for k in range(n + 1)]
        for center in range(n):
            # Odd-length (l == r) and even-length (r == l + 1) palindromes around this center.
            for l, r in ((center, center), (center, center + 1)):
                while l >= 0 and r < n and s[l] == s[r]:
                    # s[l..r] is a palindrome: finish the prefix ending at r with it.
                    cuts[r + 1] = min(cuts[r + 1], cuts[l] + 1)
                    l -= 1
                    r += 1
        return cuts[n]
