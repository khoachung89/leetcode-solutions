import sys
from typing import List, Optional

from structures import TreeNode


class Solution:
    def pathSum(self, root: Optional[TreeNode], targetSum: int) -> List[List[int]]:
        sys.setrecursionlimit(max(sys.getrecursionlimit(), 20000))  # chains up to 5000 deep
        result: List[List[int]] = []
        path: List[int] = []

        def dfs(node: Optional[TreeNode], need: int) -> None:
            if node is None:
                return
            path.append(node.val)  # choose
            need -= node.val
            if node.left is None and node.right is None:
                if need == 0:
                    result.append(path.copy())  # snapshot, the path keeps changing
            else:
                dfs(node.left, need)
                dfs(node.right, need)
            path.pop()  # undo the choice before going back up

        dfs(root, targetSum)
        return result
