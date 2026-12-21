from typing import List


class Solution:
    def leftmostBuildingQueries(self, heights: List[int], queries: List[List[int]]) -> List[int]:
        n = len(heights)
        ans = [-1] * len(queries)
        pending = [[] for _ in range(n)]  # b -> list of (needed height, query index)
        for qi, (a, b) in enumerate(queries):
            if a > b:
                a, b = b, a
            if a == b or heights[a] < heights[b]:
                ans[qi] = b  # Alice can walk to Bob's building (or they already share one)
            else:
                # Need the first j > b taller than heights[a] (which is >= heights[b]).
                pending[b].append((heights[a], qi))

        # Monotonic stack of indexes to the right of the current position:
        # stack[0] is the farthest, heights strictly decrease toward the top (end).
        stack: List[int] = []
        for i in range(n - 1, -1, -1):
            for need, qi in pending[i]:
                # The indexes taller than `need` form a prefix of the stack; take its last one.
                lo, hi = 0, len(stack) - 1
                found = -1
                while lo <= hi:
                    mid = (lo + hi) // 2
                    if heights[stack[mid]] > need:
                        found = stack[mid]
                        lo = mid + 1
                    else:
                        hi = mid - 1
                ans[qi] = found
            while stack and heights[stack[-1]] <= heights[i]:
                stack.pop()
            stack.append(i)
        return ans
