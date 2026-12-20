from typing import List


class Solution:
    def findBestValue(self, arr: List[int], target: int) -> int:
        a = sorted(arr)
        n = len(a)
        remaining = target  # target minus the values below the cap, which stay as they are
        for i, x in enumerate(a):
            cnt = n - i  # a[i:] would all be replaced by the cap
            if x * cnt >= remaining:
                # The cap lies in [a[i-1], a[i]]: the best real value is remaining / cnt.
                v = remaining // cnt
                # Round to the closer integer; on a tie keep the smaller one.
                if remaining - v * cnt > (v + 1) * cnt - remaining:
                    v += 1
                return v
            remaining -= x
        # Even with no cutting the sum is below target: the largest value is best.
        return a[-1]
