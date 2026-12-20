from typing import List, Optional

from structures import TreeNode


class Solution:
    def printTree(self, root: Optional[TreeNode]) -> List[List[str]]:
        # Height in edges, found level by level (BFS).
        height, level = -1, [root]
        while level:
            height += 1
            level = [c for n in level for c in (n.left, n.right) if c]
        width = (1 << (height + 1)) - 1
        grid = [[""] * width for _ in range(height + 1)]
        # Each node sits in the middle of its column range; a child is offset by 2^(height-row-1).
        stack = [(root, 0, (width - 1) // 2)]
        while stack:
            node, r, c = stack.pop()
            grid[r][c] = str(node.val)
            if r < height:
                offset = 1 << (height - r - 1)
                if node.left:
                    stack.append((node.left, r + 1, c - offset))
                if node.right:
                    stack.append((node.right, r + 1, c + offset))
        return grid
