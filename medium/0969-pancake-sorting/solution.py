from typing import List


class Solution:
    def pancakeSort(self, arr: List[int]) -> List[int]:
        # arr is a permutation of 1..n. For size = n down to 2: bring the value size to the
        # front with one flip, then flip it down to index size - 1, where it stays for good.
        flips = []
        for size in range(len(arr), 1, -1):
            i = arr.index(size)
            if i == size - 1:
                continue  # already in place
            if i > 0:
                flips.append(i + 1)
                arr[:i + 1] = arr[:i + 1][::-1]
            flips.append(size)
            arr[:size] = arr[:size][::-1]
        return flips
