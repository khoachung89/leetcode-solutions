/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private Dictionary<(int, int), List<TreeNode>> memo;

    public IList<TreeNode> GenerateTrees(int n)
    {
        if (n == 0) return new List<TreeNode>();
        memo = new Dictionary<(int, int), List<TreeNode>>();
        return Build(1, n);
    }

    // All BSTs holding exactly the values lo..hi (one empty tree if lo > hi).
    private List<TreeNode> Build(int lo, int hi)
    {
        if (lo > hi) return new List<TreeNode> { null };
        if (memo.TryGetValue((lo, hi), out var cached)) return cached;
        var trees = new List<TreeNode>();
        for (int root = lo; root <= hi; root++)
        {
            foreach (var left in Build(lo, root - 1))
            {
                foreach (var right in Build(root + 1, hi))
                {
                    // Subtrees are shared between results; they are never modified.
                    trees.Add(new TreeNode(root, left, right));
                }
            }
        }
        memo[(lo, hi)] = trees;
        return trees;
    }
}
