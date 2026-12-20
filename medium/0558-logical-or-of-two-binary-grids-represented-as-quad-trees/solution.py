from structures import QuadNode  # LeetCode calls this class Node


class Solution:
    def intersect(self, quadTree1: QuadNode, quadTree2: QuadNode) -> QuadNode:
        a, b = quadTree1, quadTree2
        # A leaf of ones makes its whole square one; a leaf of zeros leaves the other tree as it is.
        if a.isLeaf:
            return QuadNode(True, True) if a.val else b
        if b.isLeaf:
            return QuadNode(True, True) if b.val else a
        tl = self.intersect(a.topLeft, b.topLeft)
        tr = self.intersect(a.topRight, b.topRight)
        bl = self.intersect(a.bottomLeft, b.bottomLeft)
        br = self.intersect(a.bottomRight, b.bottomRight)
        # Four leaves with the same value describe a uniform square: merge them into one leaf.
        if tl.isLeaf and tr.isLeaf and bl.isLeaf and br.isLeaf and tl.val == tr.val == bl.val == br.val:
            return QuadNode(tl.val, True)
        return QuadNode(False, False, tl, tr, bl, br)  # an internal node's val may be anything
