from structures import TreeNode


class Solution:
    def lowestCommonAncestor(self, root: TreeNode, p: TreeNode, q: TreeNode) -> TreeNode:
        node = root
        while node:
            if p.val < node.val and q.val < node.val:
                node = node.left  # both targets are in the left subtree
            elif p.val > node.val and q.val > node.val:
                node = node.right  # both targets are in the right subtree
            else:
                return node  # the targets split here (or one of them is this node)
        return None
