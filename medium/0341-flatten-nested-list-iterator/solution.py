from typing import List

from structures import NestedInteger  # LeetCode's interface: isInteger(), getInteger(), getList()


class NestedIterator:
    def __init__(self, nestedList: List[NestedInteger]):
        # A depth-first walk paused between items: each frame is [list, index of its next item].
        self.stack = [[nestedList, 0]]

    def next(self) -> int:
        self.hasNext()  # moves the top frame onto an integer (LeetCode calls hasNext first anyway)
        frame = self.stack[-1]
        frame[1] += 1
        return frame[0][frame[1] - 1].getInteger()

    def hasNext(self) -> bool:
        # Advance until the top frame points at an integer, or nothing is left.
        while self.stack:
            items, i = self.stack[-1]
            if i == len(items):
                self.stack.pop()  # this list is finished
            elif items[i].isInteger():
                return True
            else:
                self.stack[-1][1] += 1  # step past the inner list, then walk into it
                self.stack.append([items[i].getList(), 0])
        return False
