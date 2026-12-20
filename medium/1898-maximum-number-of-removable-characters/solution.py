from typing import List


class Solution:
    def maximumRemovals(self, s: str, p: str, removable: List[int]) -> int:
        # removed_at[i] = step at which s[i] is removed (len(removable) if never)
        removed_at = [len(removable)] * len(s)
        for step, idx in enumerate(removable):
            removed_at[idx] = step

        def still_subsequence(k: int) -> bool:
            j = 0
            for i, ch in enumerate(s):
                if removed_at[i] >= k and j < len(p) and ch == p[j]:
                    j += 1
            return j == len(p)

        lo, hi = 0, len(removable)  # answer lies in [lo, hi]
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if still_subsequence(mid):
                lo = mid
            else:
                hi = mid - 1
        return lo
