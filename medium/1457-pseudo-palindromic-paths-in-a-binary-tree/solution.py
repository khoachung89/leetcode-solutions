from typing import Optional

from structures import TreeNode


class Solution:
    def pseudoPalindromicPaths(self, root: Optional[TreeNode]) -> int:
        if root is None:
            return 0
        count = 0
        # Bit d of mask = parity of how many times digit d appears on the path so far.
        stack = [(root, 0)]
        while stack:
            node, mask = stack.pop()
            mask ^= 1 << node.val
            if node.left is None and node.right is None:
                # Palindrome permutation: at most one digit with an odd count.
                if mask & (mask - 1) == 0:
                    count += 1
                continue
            if node.left:
                stack.append((node.left, mask))
            if node.right:
                stack.append((node.right, mask))
        return count
