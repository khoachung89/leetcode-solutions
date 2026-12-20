import heapq


class DinnerPlates:
    def __init__(self, capacity: int):
        self.cap = capacity
        self.stacks = []  # the last stack is always non-empty
        # Min-heap of indexes that may have room. Every index i < len(stacks) whose stack
        # is not full is in it; stale entries (full stacks, indexes past the end) are
        # skipped lazily.
        self.free = []

    def push(self, val: int) -> None:
        free, stacks = self.free, self.stacks
        while free and (free[0] >= len(stacks) or len(stacks[free[0]]) == self.cap):
            heapq.heappop(free)
        if free:
            stacks[free[0]].append(val)
        else:
            stacks.append([val])
            if self.cap > 1:
                heapq.heappush(free, len(stacks) - 1)

    def pop(self) -> int:
        if not self.stacks:
            return -1
        return self.popAtStack(len(self.stacks) - 1)

    def popAtStack(self, index: int) -> int:
        stacks = self.stacks
        if index >= len(stacks) or not stacks[index]:
            return -1
        if len(stacks[index]) == self.cap:
            heapq.heappush(self.free, index)  # it is about to get room
        val = stacks[index].pop()
        while stacks and not stacks[-1]:
            stacks.pop()  # keep the rightmost stack non-empty
        return val
