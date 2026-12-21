from collections import Counter


class Solution:
    def minimumDeletions(self, word: str, k: int) -> int:
        freqs = list(Counter(word).values())
        best = len(word)
        # try each existing frequency as the smallest one we keep
        for low in freqs:
            deleted = 0
            for f in freqs:
                if f < low:
                    deleted += f  # too rare: remove the letter entirely
                elif f > low + k:
                    deleted += f - (low + k)  # too common: trim down to low + k
            best = min(best, deleted)
        return best
