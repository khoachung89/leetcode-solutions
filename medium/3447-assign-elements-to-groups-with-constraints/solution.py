from typing import List


class Solution:
    def assignElements(self, groups: List[int], elements: List[int]) -> List[int]:
        mx = max(groups)
        owner = [-1] * (mx + 1)  # owner[v] = smallest index of an element dividing v
        seen = set()
        for j, e in enumerate(elements):
            if e > mx or e in seen:
                continue
            seen.add(e)
            for m in range(e, mx + 1, e):
                if owner[m] == -1:
                    owner[m] = j
        return [owner[g] for g in groups]
