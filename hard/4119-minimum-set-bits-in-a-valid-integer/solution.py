from typing import List


class Solution:
    def minSetBits(self, nums: List[int], k: int) -> int:
        n = len(nums)
        # AND of every window of length k: cut the array into blocks of k;
        # a window is a suffix of one block followed by a prefix of the next.
        pre = nums[:]
        suf = nums[:]
        for i in range(1, n):
            if i % k:
                pre[i] &= pre[i - 1]
        for i in range(n - 2, -1, -1):
            if (i + 1) % k:
                suf[i] &= suf[i + 1]
        xs = {suf[i] & pre[i + k - 1] for i in range(n - k + 1)}
        if 0 in xs:
            return -1
        bits = max(xs).bit_length()
        full = (1 << bits) - 1
        # has[m] = 1 when some window AND is a submask of m (sum over subsets).
        has = [0] * (1 << bits)
        for x in xs:
            has[x] = 1
        for b in range(bits):
            step = 1 << b
            for base in range(0, 1 << bits, step << 1):
                for i in range(base, base + step):
                    if has[i]:
                        has[i | step] = 1
        # y is valid iff no window AND fits inside the complement of y.
        pc = [0] * (1 << bits)
        for i in range(1, 1 << bits):
            pc[i] = pc[i >> 1] + (i & 1)
        best = bits
        for y in range(1, full + 1):
            if pc[y] < best and not has[full ^ y]:
                best = pc[y]
        return best
