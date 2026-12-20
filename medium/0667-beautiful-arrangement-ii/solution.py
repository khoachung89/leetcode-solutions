from typing import List


class Solution:
    def constructArray(self, n: int, k: int) -> List[int]:
        # 1, 2, ..., n-k-1 only uses the difference 1.
        result = list(range(1, n - k))
        # Then zigzag over n-k..n: lo, hi, lo+1, hi-1, ... gives differences k, k-1, ..., 1.
        lo, hi = n - k, n
        while lo <= hi:
            result.append(lo)
            lo += 1
            if lo <= hi:
                result.append(hi)
                hi -= 1
        return result
