/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public string SmallestFromLeaf(TreeNode root)
    {
        // Each stack entry carries the string read from that node up to the root.
        string best = null;
        var stack = new Stack<(TreeNode node, string s)>();
        if (root != null) stack.Push((root, ((char)('a' + root.val)).ToString()));
        while (stack.Count > 0)
        {
            var (node, s) = stack.Pop();
            if (node.left == null && node.right == null)
            {
                // compare whole leaf-to-root strings (ordinal, like the other languages)
                if (best == null || string.CompareOrdinal(s, best) < 0) best = s;
                continue;
            }
            foreach (var child in new[] { node.left, node.right })
            {
                if (child != null) stack.Push((child, (char)('a' + child.val) + s));
            }
        }
        return best ?? "";
    }
}
