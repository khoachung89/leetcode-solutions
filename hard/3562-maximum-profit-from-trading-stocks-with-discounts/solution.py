from typing import List


class Solution:
    def maxProfit(self, n: int, present: List[int], future: List[int],
                  hierarchy: List[List[int]], budget: int) -> int:
        children = [[] for _ in range(n)]
        for u, v in hierarchy:
            children[u - 1].append(v - 1)

        def merge(a: List[int], b: List[int]) -> List[int]:
            # Knapsack merge of two "best profit with spending at most c" tables.
            res = [0] * (budget + 1)
            for c in range(budget + 1):
                best = 0
                for x in range(c + 1):
                    val = a[x] + b[c - x]
                    if val > best:
                        best = val
                res[c] = best
            return res

        # Post-order without recursion.
        order, stack = [], [0]
        while stack:
            u = stack.pop()
            order.append(u)
            stack.extend(children[u])
        # dp[u][p][c]: best profit in u's subtree with spending at most c,
        # where p = 1 means u's boss bought (u pays half).
        dp = [None] * n
        for u in reversed(order):
            if_skip = [0] * (budget + 1)  # children see a boss that did not buy
            if_buy = [0] * (budget + 1)   # children see a boss that bought
            for v in children[u]:
                if_skip = merge(if_skip, dp[v][0])
                if_buy = merge(if_buy, dp[v][1])
            tables = []
            for p in (0, 1):
                cost = present[u] // 2 if p else present[u]
                gain = future[u] - cost
                t = if_skip[:]
                for c in range(cost, budget + 1):
                    val = if_buy[c - cost] + gain
                    if val > t[c]:
                        t[c] = val
                tables.append(t)
            dp[u] = tables
        return dp[0][0][budget]
