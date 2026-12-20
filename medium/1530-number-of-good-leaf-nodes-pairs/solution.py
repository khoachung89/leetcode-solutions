from typing import List, Optional

from structures import TreeNode


class Solution:
    def countPairs(self, root: Optional[TreeNode], distance: int) -> int:
        pairs = 0

        def dfs(node: Optional[TreeNode]) -> List[int]:
            # cnt[d] = number of leaves in this subtree at depth d below node (d <= distance)
            nonlocal pairs
            cnt = [0] * (distance + 1)
            if node is None:
                return cnt
            if node.left is None and node.right is None:
                cnt[0] = 1
                return cnt
            left = dfs(node.left)
            right = dfs(node.right)
            # A leaf at depth i on the left and one at depth j on the right are
            # (i + 1) + (j + 1) edges apart through this node.
            for i in range(distance):
                if left[i] == 0:
                    continue
                for j in range(distance - 1 - i):
                    pairs += left[i] * right[j]
            for d in range(distance):
                cnt[d + 1] = left[d] + right[d]
            return cnt

        dfs(root)
        return pairs
