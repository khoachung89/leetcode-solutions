/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class BSTIterator
{
    // The stack holds the path of nodes whose left side is done but which are not returned yet.
    private readonly Stack<TreeNode> stack = new();

    public BSTIterator(TreeNode root)
    {
        PushLeft(root);
    }

    private void PushLeft(TreeNode node)
    {
        while (node != null)
        {
            stack.Push(node);
            node = node.left;
        }
    }

    public int Next()
    {
        var node = stack.Pop(); // the smallest value not returned yet
        PushLeft(node.right); // its successors come from the right subtree first
        return node.val;
    }

    public bool HasNext() => stack.Count > 0;
}
