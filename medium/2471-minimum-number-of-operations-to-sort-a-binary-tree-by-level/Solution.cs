/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int MinimumOperations(TreeNode root)
    {
        int total = 0;
        var level = new List<TreeNode>();
        if (root != null) level.Add(root);
        while (level.Count > 0)
        {
            total += MinSwaps(level.Select(node => node.val).ToArray());
            var next = new List<TreeNode>();
            foreach (var node in level)
            {
                if (node.left != null) next.Add(node.left);
                if (node.right != null) next.Add(node.right);
            }
            level = next;
        }
        return total;
    }

    // Fewest swaps that sort distinct values: sum over permutation cycles of (length - 1).
    private static int MinSwaps(int[] vals)
    {
        int n = vals.Length;
        var order = Enumerable.Range(0, n).OrderBy(i => vals[i]).ToArray();
        var target = new int[n];
        for (int pos = 0; pos < n; pos++) target[order[pos]] = pos;
        var seen = new bool[n];
        int swaps = 0;
        for (int start = 0; start < n; start++)
        {
            int length = 0;
            for (int i = start; !seen[i]; i = target[i])
            {
                seen[i] = true;
                length++;
            }
            if (length > 0) swaps += length - 1;
        }
        return swaps;
    }
}
