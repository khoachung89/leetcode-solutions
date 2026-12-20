class Solution:
    def minimumDeletions(self, s: str) -> int:
        b_seen = 0  # 'b's kept so far in the prefix
        best = 0    # fewest deletions that make the prefix balanced
        for ch in s:
            if ch == "b":
                b_seen += 1
            else:
                # either delete this 'a', or delete every 'b' before it
                best = min(best + 1, b_seen)
        return best
