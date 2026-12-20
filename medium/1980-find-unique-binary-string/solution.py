from typing import List


class Solution:
    def findDifferentBinaryString(self, nums: List[str]) -> str:
        # Cantor's diagonal: differ from the i-th string at position i
        return "".join("1" if s[i] == "0" else "0" for i, s in enumerate(nums))
