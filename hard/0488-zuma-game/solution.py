from collections import deque


class Solution:
    def findMinStep(self, board: str, hand: str) -> int:
        start = (board, "".join(sorted(hand)))
        queue = deque([(board, start[1], 0)])
        seen = {start}
        while queue:
            cur, h, steps = queue.popleft()
            for i in range(len(cur) + 1):
                for j, ball in enumerate(h):
                    if j > 0 and h[j - 1] == ball:
                        continue  # same colour already tried at this spot
                    if i > 0 and cur[i - 1] == ball:
                        continue  # same as inserting before that ball
                    useful = i < len(cur) and cur[i] == ball  # grows a run
                    if 0 < i < len(cur) and cur[i - 1] == cur[i] != ball:
                        useful = True  # splits a pair, may help later
                    if not useful:
                        continue
                    nxt = self._clean(cur[:i] + ball + cur[i:])
                    rest = h[:j] + h[j + 1:]
                    if not nxt:
                        return steps + 1
                    if (nxt, rest) not in seen:
                        seen.add((nxt, rest))
                        queue.append((nxt, rest, steps + 1))
        return -1

    @staticmethod
    def _clean(s: str) -> str:
        """Remove runs of three or more, including chain reactions."""
        stack = []  # [colour, count]
        for c in s:
            while stack and stack[-1][0] != c and stack[-1][1] >= 3:
                stack.pop()
            if stack and stack[-1][0] == c:
                stack[-1][1] += 1
            else:
                stack.append([c, 1])
        if stack and stack[-1][1] >= 3:
            stack.pop()
        return "".join(c * k for c, k in stack)
