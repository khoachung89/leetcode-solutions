from typing import List


class Solution:
    def groupThePeople(self, groupSizes: List[int]) -> List[List[int]]:
        # One open group per size; a group is closed as soon as it reaches its size.
        res = []
        open_groups = {}
        for person, size in enumerate(groupSizes):
            g = open_groups.setdefault(size, [])
            g.append(person)
            if len(g) == size:
                res.append(g)
                open_groups[size] = []
        return res
