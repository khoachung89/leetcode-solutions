class Solution:
    def minTimeToType(self, word: str) -> int:
        # move the pointer the shorter way round the circle, then 1 second to type
        total = 0
        cur = 0
        for ch in word:
            nxt = ord(ch) - ord("a")
            d = abs(nxt - cur)
            total += min(d, 26 - d) + 1
            cur = nxt
        return total
