public class Solution
{
    public TreeNode InsertIntoBST(TreeNode root, int val)
    {
        var newNode = new TreeNode(val);
        if (root == null) return newNode;
        var node = root;
        while (true)
        {
            if (val < node.val)
            {
                if (node.left == null) { node.left = newNode; return root; } // empty spot: new leaf
                node = node.left;
            }
            else
            {
                if (node.right == null) { node.right = newNode; return root; }
                node = node.right;
            }
        }
    }
}
