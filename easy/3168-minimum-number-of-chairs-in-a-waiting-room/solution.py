class Solution:
    def minimumChairs(self, s: str) -> int:
        inside = best = 0
        for ch in s:
            inside += 1 if ch == "E" else -1
            best = max(best, inside)
        return best
