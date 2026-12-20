from typing import List


class Solution:
    def findRepeatedDnaSequences(self, s: str) -> List[str]:
        # Each base fits in 2 bits, so a 10-letter window is a 20-bit integer
        # that we can roll forward in O(1) per step.
        L = 10
        if len(s) <= L:
            return []
        code = {"A": 0, "C": 1, "G": 2, "T": 3}
        mask = (1 << (2 * L)) - 1
        window = 0
        seen, added = set(), set()
        result = []
        for i, ch in enumerate(s):
            window = ((window << 2) | code[ch]) & mask
            if i >= L - 1:
                if window in seen:
                    if window not in added:
                        added.add(window)
                        result.append(s[i - L + 1 : i + 1])
                else:
                    seen.add(window)
        return result
