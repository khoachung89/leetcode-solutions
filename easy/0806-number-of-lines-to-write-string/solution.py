from typing import List


class Solution:
    def numberOfLines(self, widths: List[int], s: str) -> List[int]:
        lines, used = 1, 0
        for ch in s:
            w = widths[ord(ch) - ord("a")]
            if used + w > 100:  # letter does not fit: start a new line
                lines += 1
                used = 0
            used += w
        return [lines, used]
