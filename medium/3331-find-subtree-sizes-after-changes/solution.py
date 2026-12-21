from typing import List


class Solution:
    def findSubtreeSizes(self, parent: List[int], s: str) -> List[int]:
        n = len(parent)
        children: List[List[int]] = [[] for _ in range(n)]
        for i in range(1, n):
            children[parent[i]].append(i)
        new_parent = parent[:]
        last = [[] for _ in range(26)]  # stack of ancestors on the current path, per letter
        preorder: List[int] = []
        stack = [(0, 0)]
        while stack:
            node, idx = stack.pop()
            c = ord(s[node]) - 97
            if idx == 0:
                preorder.append(node)
                if last[c]:
                    new_parent[node] = last[c][-1]  # closest ancestor with the same letter
                last[c].append(node)
            if idx < len(children[node]):
                stack.append((node, idx + 1))
                stack.append((children[node][idx], 0))
            else:
                last[c].pop()
        # A new parent is an old ancestor, so reversed pre-order handles children first.
        size = [1] * n
        for node in reversed(preorder):
            if node != 0:
                size[new_parent[node]] += size[node]
        return size
