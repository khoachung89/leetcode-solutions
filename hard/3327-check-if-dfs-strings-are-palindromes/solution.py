from typing import List


class Solution:
    def findAnswer(self, parent: List[int], s: str) -> List[bool]:
        n = len(parent)
        children: List[List[int]] = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)  # added in increasing order
        # One post-order walk from the root; every subtree is a contiguous block of it.
        order: List[str] = []
        start = [0] * n
        end = [0] * n
        stack = [(0, 0)]
        while stack:
            node, idx = stack.pop()
            if idx == 0:
                start[node] = len(order)
            if idx < len(children[node]):
                stack.append((node, idx + 1))
                stack.append((children[node][idx], 0))
            else:
                order.append(s[node])
                end[node] = len(order) - 1
        # Manacher on t = #c#c#...#: rad[c] = length of the longest palindrome centred at c.
        t = "#" + "#".join(order) + "#"
        m = len(t)
        rad = [0] * m
        center = right = 0
        for i in range(m):
            r = min(rad[2 * center - i], right - i) if i < right else 0
            while i - r - 1 >= 0 and i + r + 1 < m and t[i - r - 1] == t[i + r + 1]:
                r += 1
            rad[i] = r
            if i + r > right:
                center, right = i, i + r
        return [rad[start[v] + end[v] + 1] >= end[v] - start[v] + 1 for v in range(n)]
