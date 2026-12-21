from collections import Counter
from typing import List


class Solution:
    def maximumWidth(self, planks: List[int]) -> int:
        # For a height H, single planks of height H count once each, and the remaining
        # planks pair up by value: v with H - v gives min(cnt[v], cnt[H - v]) pairs
        # (cnt[v] // 2 when v == H - v). These pair groups never share a value, so
        # summing them over all value pairs (u <= v) per sum H gives the best for H.
        cnt = Counter(planks)
        vals = sorted(cnt)
        pairs = {}
        for a in range(len(vals)):
            u = vals[a]
            cu = cnt[u]
            pairs[2 * u] = pairs.get(2 * u, 0) + cu // 2
            for b in range(a + 1, len(vals)):
                v = vals[b]
                pairs[u + v] = pairs.get(u + v, 0) + min(cu, cnt[v])
        best = max(cnt.values())
        for h, p in pairs.items():
            best = max(best, p + cnt.get(h, 0))
        return best
