from typing import List


class Solution:
    def subsequenceSumAfterCapping(self, nums: List[int], k: int) -> List[bool]:
        n = len(nums)
        a = sorted(nums)
        mask = (1 << (k + 1)) - 1
        reach = 1  # bit s set: some subset of the values below x sums to s
        i = 0
        ans = []
        for x in range(1, n + 1):
            # values smaller than x are not capped: add them to the subset-sum bitset
            while i < n and a[i] < x:
                reach = (reach | (reach << a[i])) & mask
                i += 1
            # the other n - i values all become x: use j of them
            capped = n - i
            ok = False
            j = 0
            while j <= capped and j * x <= k:
                if (reach >> (k - j * x)) & 1:
                    ok = True
                    break
                j += 1
            ans.append(ok)
        return ans
