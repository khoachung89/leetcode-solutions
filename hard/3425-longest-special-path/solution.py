from typing import List


class Solution:
    def longestSpecialPath(self, edges: List[List[int]], nums: List[int]) -> List[int]:
        n = len(nums)
        adj = [[] for _ in range(n)]
        for u, v, w in edges:
            adj[u].append((v, w))
            adj[v].append((u, w))

        dist = [0] * n         # dist[d]: distance from the root to the path node at depth d
        last = {}              # value -> depth of its latest occurrence on the current path
        best_len, best_nodes = 0, 1

        # Iterative DFS. Each frame: node, parent, depth, window top, saved last depth, next edge index.
        stack = [[0, -1, 0, 0, -1, 0]]
        last_saved = last.get(nums[0], -1)
        stack[0][4] = last_saved
        last[nums[0]] = 0
        while stack:
            frame = stack[-1]
            node, parent, depth, top = frame[0], frame[1], frame[2], frame[3]
            if frame[5] < len(adj[node]):
                child, w = adj[node][frame[5]]
                frame[5] += 1
                if child == parent:
                    continue
                d = depth + 1
                dist[d] = dist[depth] + w
                prev = last.get(nums[child], -1)
                child_top = max(top, prev + 1)  # the window may not contain the value twice
                last[nums[child]] = d
                length, nodes = dist[d] - dist[child_top], d - child_top + 1
                if length > best_len or (length == best_len and nodes < best_nodes):
                    best_len, best_nodes = length, nodes
                stack.append([child, node, d, child_top, prev, 0])
            else:
                # Leaving the node: restore the previous occurrence of its value.
                if frame[4] == -1:
                    del last[nums[node]]
                else:
                    last[nums[node]] = frame[4]
                stack.pop()
        return [best_len, best_nodes]
