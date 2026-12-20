from typing import List


class Solution:
    def sortPeople(self, names: List[str], heights: List[int]) -> List[str]:
        # Sort indexes by height, tallest first (heights are distinct), then read the names.
        order = sorted(range(len(names)), key=lambda i: -heights[i])
        return [names[i] for i in order]
