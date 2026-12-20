from typing import List


class Solution:
    def partitionLabels(self, s: str) -> List[int]:
        last = {ch: i for i, ch in enumerate(s)}  # last index of every letter
        sizes = []
        start = end = 0
        for i, ch in enumerate(s):
            end = max(end, last[ch])  # the current part must reach this far
            if i == end:  # nothing seen so far appears later: close the part
                sizes.append(end - start + 1)
                start = i + 1
        return sizes
