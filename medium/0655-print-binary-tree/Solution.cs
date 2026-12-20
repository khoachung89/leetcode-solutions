/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<IList<string>> PrintTree(TreeNode root)
    {
        // Height in edges, found level by level (BFS).
        int height = -1;
        var level = new List<TreeNode> { root };
        while (level.Count > 0)
        {
            height++;
            var next = new List<TreeNode>();
            foreach (var n in level)
            {
                if (n.left != null) next.Add(n.left);
                if (n.right != null) next.Add(n.right);
            }
            level = next;
        }
        int width = (1 << (height + 1)) - 1;
        var grid = new string[height + 1][];
        for (int r = 0; r <= height; r++) grid[r] = Enumerable.Repeat("", width).ToArray();
        // Each node sits in the middle of its column range; a child is offset by 2^(height-row-1).
        var stack = new Stack<(TreeNode node, int r, int c)>();
        stack.Push((root, 0, (width - 1) / 2));
        while (stack.Count > 0)
        {
            var (node, r, c) = stack.Pop();
            grid[r][c] = node.val.ToString();
            if (r < height)
            {
                int offset = 1 << (height - r - 1);
                if (node.left != null) stack.Push((node.left, r + 1, c - offset));
                if (node.right != null) stack.Push((node.right, r + 1, c + offset));
            }
        }
        return grid.Select(row => (IList<string>)row.ToList()).ToList();
    }
}
