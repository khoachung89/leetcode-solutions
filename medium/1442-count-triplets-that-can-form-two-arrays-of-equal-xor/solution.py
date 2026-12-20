from typing import List


class Solution:
    def countTriplets(self, arr: List[int]) -> int:
        # xor(arr[i..j-1]) == xor(arr[j..k]) exactly when prefix[i] == prefix[k + 1],
        # and then every j in (i, k] works: k - i triplets for the pair of prefix indexes.
        # For prefix index t and an earlier index a with the same prefix value,
        # the pair adds t - a - 1, so keep a count and an index sum per prefix value.
        count = {0: 1}
        index_sum = {0: 0}
        prefix = 0
        total = 0
        for t in range(1, len(arr) + 1):
            prefix ^= arr[t - 1]
            c = count.get(prefix, 0)
            total += c * (t - 1) - index_sum.get(prefix, 0)
            count[prefix] = c + 1
            index_sum[prefix] = index_sum.get(prefix, 0) + t
        return total
