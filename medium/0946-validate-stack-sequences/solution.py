from typing import List


class Solution:
    def validateStackSequences(self, pushed: List[int], popped: List[int]) -> bool:
        stack = []
        j = 0  # next value of popped we are waiting for
        for x in pushed:
            stack.append(x)
            # Pop greedily while the top is the value that must leave next.
            while stack and j < len(popped) and stack[-1] == popped[j]:
                stack.pop()
                j += 1
        return j == len(popped)
