/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<IList<int>> VerticalTraversal(TreeNode root)
    {
        // Collect (column, row, value) for every node, then one sort puts them in output order.
        var entries = new List<(int col, int row, int val)>();
        var stack = new Stack<(TreeNode node, int row, int col)>();
        if (root != null) stack.Push((root, 0, 0));
        while (stack.Count > 0)
        {
            var (node, row, col) = stack.Pop();
            entries.Add((col, row, node.val));
            if (node.left != null) stack.Push((node.left, row + 1, col - 1));
            if (node.right != null) stack.Push((node.right, row + 1, col + 1));
        }
        entries.Sort(); // tuples compare column, then row, then value
        var result = new List<IList<int>>();
        int? prevCol = null;
        foreach (var (col, _, val) in entries)
        {
            if (col != prevCol)
            {
                // a new column starts a new group
                result.Add(new List<int>());
                prevCol = col;
            }
            result[result.Count - 1].Add(val);
        }
        return result;
    }
}
