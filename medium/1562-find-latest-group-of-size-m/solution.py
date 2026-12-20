from typing import List


class Solution:
    def findLatestStep(self, arr: List[int], m: int) -> int:
        n = len(arr)
        if m == n:
            return n  # the last step makes one group of size n
        # length[i] is the size of the group that ends or starts at i;
        # only the two end cells of a group are kept up to date.
        length = [0] * (n + 2)
        groups_of_m = 0
        latest = -1
        for step, pos in enumerate(arr, 1):
            left, right = length[pos - 1], length[pos + 1]
            size = left + right + 1
            length[pos - left] = length[pos + right] = size
            if left == m:
                groups_of_m -= 1
            if right == m:
                groups_of_m -= 1
            if size == m:
                groups_of_m += 1
            if groups_of_m > 0:
                latest = step
        return latest
