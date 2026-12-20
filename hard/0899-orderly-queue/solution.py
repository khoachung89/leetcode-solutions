class Solution:
    def orderlyQueue(self, s: str, k: int) -> str:
        if k == 1:
            # Only rotations are reachable: take the smallest one.
            return min(s[i:] + s[:i] for i in range(len(s)))
        # With k >= 2 any two neighbours can be swapped, so every permutation is reachable.
        return "".join(sorted(s))
