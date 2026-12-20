from typing import List


class Solution:
    def maximumCostSubstring(self, s: str, chars: str, vals: List[int]) -> int:
        value = [i + 1 for i in range(26)]  # default: position in the alphabet
        for c, v in zip(chars, vals):
            value[ord(c) - 97] = v
        best = cur = 0  # the empty substring costs 0
        for c in s:
            cur = max(0, cur + value[ord(c) - 97])
            best = max(best, cur)
        return best
