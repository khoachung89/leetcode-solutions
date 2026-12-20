/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public long KthLargestLevelSum(TreeNode root, int k)
    {
        // Breadth-first search: one sum per level (long: a level can sum to about 5 * 10^10).
        var sums = new List<long>();
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0)
        {
            long s = 0;
            for (int i = queue.Count; i > 0; i--)
            {
                var node = queue.Dequeue();
                s += node.val;
                if (node.left != null) queue.Enqueue(node.left);
                if (node.right != null) queue.Enqueue(node.right);
            }
            sums.Add(s);
        }
        if (sums.Count < k) return -1;
        sums.Sort((a, b) => b.CompareTo(a));
        return sums[k - 1];
    }
}
