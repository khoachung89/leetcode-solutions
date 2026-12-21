from typing import List


class Solution:
    def pathExistenceQueries(self, n: int, nums: List[int], maxDiff: int, queries: List[List[int]]) -> List[int]:
        order = sorted(range(n), key=lambda i: nums[i])
        pos = [0] * n
        for p, i in enumerate(order):
            pos[i] = p
        vals = [nums[i] for i in order]

        # reach[p]: the farthest sorted position one edge from p can reach
        reach = [0] * n
        j = 0
        for p in range(n):
            if j < p:
                j = p
            while j + 1 < n and vals[j + 1] - vals[p] <= maxDiff:
                j += 1
            reach[p] = j

        levels = max(1, n.bit_length())
        up = [reach]
        for _ in range(1, levels):
            prev = up[-1]
            up.append([prev[prev[p]] for p in range(n)])

        answers = []
        for u, v in queries:
            a, b = pos[u], pos[v]
            if a == b:
                answers.append(0)
                continue
            if a > b:
                a, b = b, a
            # jump as far as possible while still short of b, then one final edge
            steps, cur = 0, a
            for k in range(levels - 1, -1, -1):
                if up[k][cur] < b:
                    cur = up[k][cur]
                    steps += 1 << k
            answers.append(steps + 1 if reach[cur] >= b else -1)
        return answers
