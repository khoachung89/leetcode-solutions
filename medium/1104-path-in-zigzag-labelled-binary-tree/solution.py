from typing import List


class Solution:
    def pathInZigZagTree(self, label: int) -> List[int]:
        level_start = 1
        while level_start * 2 <= label:  # first label of label's row
            level_start *= 2
        path = []
        while label >= 1:
            path.append(label)
            level_end = level_start * 2 - 1
            # mirror the label inside its row, then take the ordinary parent
            label = (level_start + level_end - label) // 2
            level_start //= 2
        path.reverse()
        return path
