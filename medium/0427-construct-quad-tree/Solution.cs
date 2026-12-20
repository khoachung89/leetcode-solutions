/**
 * LeetCode calls this class Node; here it is QuadNode (tools/cs/Structures.cs):
 * public class QuadNode { public bool val, isLeaf; public QuadNode topLeft, topRight, bottomLeft, bottomRight; }
 */
public class Solution
{
    public QuadNode Construct(int[][] grid) => Build(grid, 0, 0, grid.Length);

    private static QuadNode Build(int[][] grid, int row, int col, int size)
    {
        if (size == 1) return new QuadNode(grid[row][col] == 1, true);
        int half = size / 2;
        var tl = Build(grid, row, col, half);
        var tr = Build(grid, row, col + half, half);
        var bl = Build(grid, row + half, col, half);
        var br = Build(grid, row + half, col + half, half);
        // Four leaves holding the same value describe a uniform square: merge them into one leaf.
        if (tl.isLeaf && tr.isLeaf && bl.isLeaf && br.isLeaf && tl.val == tr.val && tr.val == bl.val && bl.val == br.val)
            return new QuadNode(tl.val, true);
        return new QuadNode(true, false, tl, tr, bl, br); // an internal node's val may be anything
    }
}
