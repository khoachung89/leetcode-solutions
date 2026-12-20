class Solution:
    def secondHighest(self, s: str) -> int:
        first = second = -1
        for ch in s:
            if ch.isdigit():
                d = int(ch)
                if d > first:
                    first, second = d, first
                elif second < d < first:
                    second = d
        return second
