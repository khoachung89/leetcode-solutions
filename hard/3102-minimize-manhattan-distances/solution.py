from typing import List


class Solution:
    def minimumDistance(self, points: List[List[int]]) -> int:
        n = len(points)
        s = [x + y for x, y in points]  # Manhattan distance = max(|ds|, |dd|)
        d = [x - y for x, y in points]

        def spread(skip: int) -> int:
            """Largest pairwise Manhattan distance with point `skip` removed."""
            hi_s = hi_d = float("-inf")
            lo_s = lo_d = float("inf")
            for i in range(n):
                if i == skip:
                    continue
                hi_s, lo_s = max(hi_s, s[i]), min(lo_s, s[i])
                hi_d, lo_d = max(hi_d, d[i]), min(lo_d, d[i])
            return max(hi_s - lo_s, hi_d - lo_d)

        # only removing a point that holds one of the four extremes can help
        candidates = {
            max(range(n), key=s.__getitem__),
            min(range(n), key=s.__getitem__),
            max(range(n), key=d.__getitem__),
            min(range(n), key=d.__getitem__),
        }
        return min(spread(c) for c in candidates)
