/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode BstFromPreorder(int[] preorder)
    {
        if (preorder.Length == 0) return null;
        var root = new TreeNode(preorder[0]);
        // Stack: nodes that may still receive a right child, values decreasing upward.
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        for (int i = 1; i < preorder.Length; i++)
        {
            int v = preorder[i];
            var node = new TreeNode(v);
            var parent = stack.Peek();
            // Pop every node smaller than v: the last one popped is v's parent (v goes right).
            while (stack.Count > 0 && stack.Peek().val < v) parent = stack.Pop();
            if (parent.val < v) parent.right = node;
            else parent.left = node;
            stack.Push(node);
        }
        return root;
    }
}
