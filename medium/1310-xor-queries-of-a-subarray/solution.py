from typing import List


class Solution:
    def xorQueries(self, arr: List[int], queries: List[List[int]]) -> List[int]:
        # prefix[i] = arr[0] ^ ... ^ arr[i-1]; XOR cancels the common prefix.
        prefix = [0] * (len(arr) + 1)
        for i, x in enumerate(arr):
            prefix[i + 1] = prefix[i] ^ x
        return [prefix[r + 1] ^ prefix[l] for l, r in queries]
