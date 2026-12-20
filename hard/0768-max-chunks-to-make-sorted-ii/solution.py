from typing import List


class Solution:
    def maxChunksToSorted(self, arr: List[int]) -> int:
        stack = []  # maximum of each chunk so far, non-decreasing from bottom to top
        for x in arr:
            if not stack or x >= stack[-1]:
                stack.append(x)  # x can start a chunk of its own
            else:
                # x must join every chunk whose maximum is larger than x; merge them.
                top = stack.pop()
                while stack and stack[-1] > x:
                    stack.pop()
                stack.append(top)  # the merged chunk keeps the largest maximum
        return len(stack)
