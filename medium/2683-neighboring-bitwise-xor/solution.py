from typing import List


class Solution:
    def doesValidArrayExist(self, derived: List[int]) -> bool:
        # Every original bit appears in exactly two derived values,
        # so the XOR of all derived values must be 0.
        x = 0
        for d in derived:
            x ^= d
        return x == 0
