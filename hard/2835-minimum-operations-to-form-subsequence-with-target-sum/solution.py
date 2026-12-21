from typing import List


class Solution:
    def minOperations(self, nums: List[int], target: int) -> int:
        if sum(nums) < target:
            return -1
        cnt = [0] * 64
        for x in nums:
            cnt[x.bit_length() - 1] += 1
        ops = 0
        for i in range(62):
            if (target >> i) & 1:
                if cnt[i] > 0:
                    cnt[i] -= 1
                else:
                    # Split the smallest larger power down to 2^i:
                    # 2^j -> 2^(j-1) + ... + 2^(i+1) + 2^i + 2^i, j - i operations.
                    j = i + 1
                    while cnt[j] == 0:
                        j += 1
                    ops += j - i
                    cnt[j] -= 1
                    for t in range(i + 1, j):
                        cnt[t] += 1
                    # One 2^i is used for the target bit, the other stays in cnt[i].
                    cnt[i] += 1
            # Leftover small powers can pair up to serve higher bits.
            cnt[i + 1] += cnt[i] // 2
        return ops
