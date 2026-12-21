from typing import List


class Solution:
    def canRemoveAll(self, types: List[int], colors: List[int], groupSize: List[int]) -> bool:
        # Stack of runs [type, color, length]; a run disappears the moment it reaches its group size.
        stack = []
        for t, c in zip(types, colors):
            if stack and stack[-1][0] == t and stack[-1][1] == c:
                stack[-1][2] += 1
            else:
                stack.append([t, c, 1])
            if stack[-1][2] == groupSize[t]:
                stack.pop()
        return not stack
