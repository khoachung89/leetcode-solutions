public class Solution
{
    public TreeNode DeleteNode(TreeNode root, int key)
    {
        // 1. Walk down to the node holding key, remembering its parent.
        TreeNode parent = null, node = root;
        while (node != null && node.val != key)
        {
            parent = node;
            node = key < node.val ? node.left : node.right;
        }
        if (node == null) return root; // key is not in the tree

        // 2. Two children: copy the in-order successor (smallest key on the right) into node,
        //    then unlink the successor, which has no left child.
        if (node.left != null && node.right != null)
        {
            TreeNode succParent = node, succ = node.right;
            while (succ.left != null)
            {
                succParent = succ;
                succ = succ.left;
            }
            node.val = succ.val;
            if (succParent == node) succParent.right = succ.right;
            else succParent.left = succ.right;
            return root;
        }

        // 3. At most one child: that child (or null) takes the node's place.
        var child = node.left ?? node.right;
        if (parent == null) return child;
        if (parent.left == node) parent.left = child;
        else parent.right = child;
        return root;
    }
}
