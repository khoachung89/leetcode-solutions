/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class FindElements
{
    private readonly HashSet<int> seen = new();

    public FindElements(TreeNode root)
    {
        // Rebuild the values top-down (root 0, left 2x + 1, right 2x + 2) and remember them all.
        var stack = new Stack<(TreeNode node, int val)>();
        if (root != null) stack.Push((root, 0));
        while (stack.Count > 0)
        {
            var (node, val) = stack.Pop();
            node.val = val;
            seen.Add(val);
            if (node.left != null) stack.Push((node.left, 2 * val + 1));
            if (node.right != null) stack.Push((node.right, 2 * val + 2));
        }
    }

    public bool Find(int target) => seen.Contains(target);
}
