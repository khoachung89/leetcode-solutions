from typing import List, Optional

from structures import TreeNode


class Solution:
    def flipMatchVoyage(self, root: Optional[TreeNode], voyage: List[int]) -> List[int]:
        # Walk the tree in preorder, letting voyage decide the order. Each node must be the next
        # voyage value. If its right child is the value after it while a left child exists,
        # flipping is the only way to match, so flip it (visit right first). Values are distinct,
        # so every choice is forced and the flips found are the fewest possible.
        flips, stack, i = [], [root], 0
        while stack:
            node = stack.pop()
            if node.val != voyage[i]:
                return [-1]
            i += 1
            if node.left and node.right and node.right.val == voyage[i]:
                flips.append(node.val)
                stack += [node.left, node.right]  # right is popped first
            else:
                stack += [c for c in (node.right, node.left) if c]
        return flips
