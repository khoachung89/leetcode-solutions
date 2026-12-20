from collections import deque
from typing import List


class Solution:
    def openLock(self, deadends: List[str], target: str) -> int:
        seen = set(deadends)
        if "0000" in seen:
            return -1
        seen.add("0000")
        queue = deque(["0000"])
        steps = 0
        while queue:
            for _ in range(len(queue)):
                cur = queue.popleft()
                if cur == target:
                    return steps
                for i in range(4):
                    d = ord(cur[i]) - 48
                    for nd in ((d + 1) % 10, (d + 9) % 10):
                        nxt = cur[:i] + chr(48 + nd) + cur[i + 1:]
                        if nxt not in seen:
                            seen.add(nxt)
                            queue.append(nxt)
            steps += 1
        return -1
