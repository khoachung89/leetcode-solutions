from typing import List


class Solution:
    def canThreePartsEqualSum(self, arr: List[int]) -> bool:
        total = sum(arr)
        if total % 3 != 0:
            return False
        target = total // 3
        parts, running = 0, 0
        for i in range(len(arr) - 1):  # the last part must keep at least one element
            running += arr[i]
            if running == target:
                parts += 1
                running = 0
                if parts == 2:  # the rest sums to target automatically
                    return True
        return False
