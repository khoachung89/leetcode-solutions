/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Codec
{
    // Encodes a tree to a single string.
    // Preorder values only: in a BST the order of keys already fixes the shape.
    public string serialize(TreeNode root)
    {
        var output = new List<string>();
        var stack = new Stack<TreeNode>();
        if (root != null) stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            output.Add(node.val.ToString());
            if (node.right != null) stack.Push(node.right);
            if (node.left != null) stack.Push(node.left); // pushed last so it is visited first
        }
        return string.Join(",", output);
    }

    // Decodes your encoded data to tree.
    public TreeNode deserialize(string data)
    {
        if (string.IsNullOrEmpty(data)) return null;
        var values = data.Split(',').Select(int.Parse).ToArray();
        var root = new TreeNode(values[0]);
        // Stack = the path of nodes that may still receive a right child, values decreasing upward.
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        for (int i = 1; i < values.Length; i++)
        {
            int v = values[i];
            var node = new TreeNode(v);
            TreeNode parent = null;
            while (stack.Count > 0 && stack.Peek().val < v) parent = stack.Pop();
            if (parent != null) parent.right = node; // the last node smaller than v: v is its right child
            else stack.Peek().left = node; // v is smaller than everything open
            stack.Push(node);
        }
        return root;
    }
}
