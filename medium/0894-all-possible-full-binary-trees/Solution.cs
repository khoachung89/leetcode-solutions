/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private readonly Dictionary<int, IList<TreeNode>> memo = new();

    public IList<TreeNode> AllPossibleFBT(int n)
    {
        if (n % 2 == 0) return new List<TreeNode>(); // a full binary tree always has an odd number of nodes
        if (n == 1) return new List<TreeNode> { new TreeNode(0) };
        if (memo.TryGetValue(n, out var cached)) return cached;
        var trees = new List<TreeNode>();
        for (int left = 1; left < n - 1; left += 2) // odd sizes for the left subtree
            foreach (var l in AllPossibleFBT(left))
                foreach (var r in AllPossibleFBT(n - 1 - left))
                    trees.Add(new TreeNode(0, l, r)); // subtrees are shared; they are never modified
        memo[n] = trees;
        return trees;
    }
}
