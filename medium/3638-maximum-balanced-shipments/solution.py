from typing import List


class Solution:
    def maxBalancedShipments(self, weight: List[int]) -> int:
        count = 0
        best = 0  # largest weight in the shipment being built
        for w in weight:
            if w < best:
                # close the shipment here: it ends below its maximum
                count += 1
                best = 0
            else:
                best = max(best, w)
        return count
