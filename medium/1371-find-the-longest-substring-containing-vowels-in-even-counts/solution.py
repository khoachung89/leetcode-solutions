class Solution:
    def findTheLongestSubstring(self, s: str) -> int:
        bit = {"a": 1, "e": 2, "i": 4, "o": 8, "u": 16}
        # first[mask] = earliest prefix length whose vowel parities equal mask.
        first = [-1] * 32
        first[0] = 0
        mask = best = 0
        for i, ch in enumerate(s, 1):
            mask ^= bit.get(ch, 0)
            if first[mask] == -1:
                first[mask] = i
            else:
                # Same parity at both ends: every vowel occurs an even number of times between them.
                best = max(best, i - first[mask])
        return best
