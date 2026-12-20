class Solution:
    def longestAwesome(self, s: str) -> int:
        # first[mask] = earliest prefix index whose digit-parity mask is `mask`
        first = [-1] * 1024
        first[0] = 0
        mask = 0
        best = 0
        for i, ch in enumerate(s, 1):
            mask ^= 1 << (ord(ch) - 48)
            # all digits even between the two prefixes
            if first[mask] != -1:
                best = max(best, i - first[mask])
            else:
                first[mask] = i
            # exactly one digit odd: flip each bit in turn
            for d in range(10):
                j = first[mask ^ (1 << d)]
                if j != -1:
                    best = max(best, i - j)
        return best
