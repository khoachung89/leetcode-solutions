from typing import List

from structures import QuadNode  # LeetCode calls this class Node


class Solution:
    def construct(self, grid: List[List[int]]) -> QuadNode:
        def build(row: int, col: int, size: int) -> QuadNode:
            if size == 1:
                return QuadNode(grid[row][col] == 1, True)
            half = size // 2
            tl = build(row, col, half)
            tr = build(row, col + half, half)
            bl = build(row + half, col, half)
            br = build(row + half, col + half, half)
            # Four leaves holding the same value describe a uniform square: merge them into one leaf.
            if tl.isLeaf and tr.isLeaf and bl.isLeaf and br.isLeaf and tl.val == tr.val == bl.val == br.val:
                return QuadNode(tl.val, True)
            return QuadNode(True, False, tl, tr, bl, br)  # an internal node's val may be anything

        return build(0, 0, len(grid))
