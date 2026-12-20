from collections import Counter
from typing import List


class Solution:
    def canReorderDoubled(self, arr: List[int]) -> bool:
        count = Counter(arr)
        # Zeros can only pair with each other.
        if count[0] % 2:
            return False
        # The value with the smallest absolute value cannot be anyone's double,
        # so it must pair with its own double. Process values in that order.
        for x in sorted(count, key=abs):
            if x == 0 or count[x] == 0:
                continue
            if count[2 * x] < count[x]:
                return False
            count[2 * x] -= count[x]
        return True
