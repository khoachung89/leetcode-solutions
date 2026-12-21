/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int KthLargestPerfectSubtree(TreeNode root, int k)
    {
        var sizes = new List<int>();
        var height = new Dictionary<TreeNode, int>(); // perfect height, or -1 if not perfect
        int H(TreeNode node) => node == null ? 0 : height[node];
        // Iterative post-order: children are finished before their parent.
        var stack = new Stack<(TreeNode node, bool done)>();
        stack.Push((root, false));
        while (stack.Count > 0)
        {
            var (node, done) = stack.Pop();
            if (node == null) continue;
            if (!done)
            {
                stack.Push((node, true));
                stack.Push((node.left, false));
                stack.Push((node.right, false));
                continue;
            }
            int hl = H(node.left), hr = H(node.right);
            if (hl >= 0 && hl == hr)
            {
                height[node] = hl + 1;
                sizes.Add((1 << (hl + 1)) - 1);
            }
            else
            {
                height[node] = -1;
            }
        }
        sizes.Sort((a, b) => b.CompareTo(a));
        return k <= sizes.Count ? sizes[k - 1] : -1;
    }
}
