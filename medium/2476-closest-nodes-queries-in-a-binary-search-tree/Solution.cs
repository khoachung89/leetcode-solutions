/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<IList<int>> ClosestNodes(TreeNode root, IList<int> queries)
    {
        // In-order traversal of a BST gives its values in sorted order.
        var vals = new List<int>();
        var stack = new Stack<TreeNode>();
        var node = root;
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            vals.Add(node.val);
            node = node.right;
        }

        int n = vals.Count;
        var result = new List<IList<int>>();
        foreach (int q in queries)
        {
            // first index with vals[i] >= q
            int lo = 0, hi = n;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (vals[mid] < q) lo = mid + 1;
                else hi = mid;
            }
            int i = lo;
            if (i < n && vals[i] == q)
            {
                result.Add(new List<int> { q, q });
                continue;
            }
            result.Add(new List<int> { i > 0 ? vals[i - 1] : -1, i < n ? vals[i] : -1 });
        }
        return result;
    }
}
