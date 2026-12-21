from typing import List

MOD = 10**9 + 7


class Solution:
    def countEffective(self, nums: List[int]) -> int:
        n = len(nums)
        total = 0
        for x in nums:
            total |= x
        bits = [b for b in range(total.bit_length()) if total >> b & 1]
        m = len(bits)
        # Compress every number to the m bits of total.
        f = [0] * (1 << m)
        for x in nums:
            c = 0
            for i, b in enumerate(bits):
                if x >> b & 1:
                    c |= 1 << i
            f[c] += 1
        # Sum over subsets: f[mask] = how many numbers fit inside mask.
        for i in range(m):
            for mask in range(1 << m):
                if mask >> i & 1:
                    f[mask] += f[mask ^ (1 << i)]
        pow2 = [1] * (n + 1)
        for i in range(n):
            pow2[i + 1] = pow2[i] * 2 % MOD
        full = (1 << m) - 1
        # Inclusion-exclusion: kept sets whose OR is exactly total.
        keep = 0
        for mask in range(1 << m):
            term = pow2[f[mask]]
            if bin(full ^ mask).count("1") % 2:
                keep -= term
            else:
                keep += term
        return (pow2[n] - keep) % MOD
