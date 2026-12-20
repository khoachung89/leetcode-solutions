from typing import List


class Solution:
    def smallestMissingValueSubtree(self, parents: List[int], nums: List[int]) -> List[int]:
        n = len(parents)
        ans = [1] * n
        try:
            node = nums.index(1)  # only ancestors of this node can miss something above 1
        except ValueError:
            return ans
        children = [[] for _ in range(n)]
        for v in range(1, n):
            children[parents[v]].append(v)
        seen = [False] * (max(nums) + 2)
        visited = [False] * n
        missing = 1
        while node != -1:
            # add every value of node's subtree that is not already in the set
            stack = [node]
            while stack:
                x = stack.pop()
                if visited[x]:
                    continue
                visited[x] = True
                seen[nums[x]] = True
                for c in children[x]:
                    if not visited[c]:
                        stack.append(c)
            while seen[missing]:
                missing += 1
            ans[node] = missing
            node = parents[node]
        return ans
