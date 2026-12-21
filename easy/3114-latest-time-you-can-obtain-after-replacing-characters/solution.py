class Solution:
    def findLatestTime(self, s: str) -> str:
        # try every valid time from the latest down; the first one that fits the pattern wins
        for h in range(11, -1, -1):
            for m in range(59, -1, -1):
                t = f"{h:02d}:{m:02d}"
                if all(p == "?" or p == c for p, c in zip(s, t)):
                    return t
        return ""
