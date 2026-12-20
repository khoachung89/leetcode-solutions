from typing import List


class Solution:
    def prevPermOpt1(self, arr: List[int]) -> List[int]:
        n = len(arr)
        # The rightmost descent arr[i] > arr[i + 1]: changing position i is the
        # smallest step down, since everything after it is non-decreasing.
        i = n - 2
        while i >= 0 and arr[i] <= arr[i + 1]:
            i -= 1
        if i < 0:
            return arr  # already the smallest permutation
        # Largest value after i that is smaller than arr[i] (the suffix is sorted,
        # so scan from the right) ...
        j = n - 1
        while arr[j] >= arr[i]:
            j -= 1
        # ... and its leftmost copy, so the larger digits stay as far left as possible.
        while arr[j - 1] == arr[j]:
            j -= 1
        arr[i], arr[j] = arr[j], arr[i]
        return arr
