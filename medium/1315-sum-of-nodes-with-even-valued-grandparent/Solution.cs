/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public int SumEvenGrandparent(TreeNode root)
    {
        // Each entry: a node plus whether its parent and grandparent are even.
        int total = 0;
        var stack = new Stack<(TreeNode node, bool parentEven, bool grandEven)>();
        stack.Push((root, false, false));
        while (stack.Count > 0)
        {
            var (node, parentEven, grandEven) = stack.Pop();
            if (node == null) continue;
            if (grandEven) total += node.val;
            bool even = node.val % 2 == 0;
            stack.Push((node.left, even, parentEven));
            stack.Push((node.right, even, parentEven));
        }
        return total;
    }
}
