from typing import List


class Solution:
    def duplicateZeros(self, arr: List[int]) -> None:
        n = len(arr)
        zeros = arr.count(0)  # shift of arr[i] = zeros in arr[0..i]
        # Walk backwards so every write lands on a slot already read.
        for i in range(n - 1, -1, -1):
            if i + zeros < n:
                arr[i + zeros] = arr[i]
            if arr[i] == 0:
                zeros -= 1  # the first copy of this zero sits one place earlier
                if i + zeros < n:
                    arr[i + zeros] = 0
