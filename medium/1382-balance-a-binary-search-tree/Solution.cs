/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode BalanceBST(TreeNode root)
    {
        // 1. In-order traversal (iterative) gives the values in sorted order.
        var vals = new List<int>();
        var stack = new Stack<TreeNode>();
        var cur = root;
        while (stack.Count > 0 || cur != null)
        {
            while (cur != null)
            {
                stack.Push(cur);
                cur = cur.left;
            }
            cur = stack.Pop();
            vals.Add(cur.val);
            cur = cur.right;
        }
        // 2. Rebuild: the middle value becomes the root, each half a subtree (depth O(log n)).
        return Build(vals, 0, vals.Count - 1);
    }

    private static TreeNode Build(List<int> vals, int lo, int hi)
    {
        if (lo > hi) return null;
        int mid = (lo + hi) / 2;
        return new TreeNode(vals[mid], Build(vals, lo, mid - 1), Build(vals, mid + 1, hi));
    }
}
