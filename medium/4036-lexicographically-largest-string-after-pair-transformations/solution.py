from typing import List


class Solution:
    def largestString(self, nums: List[int]) -> List[str]:
        ans = []
        for x in nums:
            parts = []
            z = 1 << 25  # 'z' needs 2^25 'a's and can grow no further
            parts.append("z" * (x // z))
            x %= z
            for b in range(24, -1, -1):  # remaining count in binary, biggest letter first
                if x >> b & 1:
                    parts.append(chr(ord("a") + b))
            ans.append("".join(parts))
        return ans
