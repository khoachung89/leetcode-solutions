/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Codec
{
    // Encodes a tree to a single string.
    // Level order; every missing child is written as "#", so the shape is recoverable.
    public string serialize(TreeNode root)
    {
        if (root == null) return "";
        var output = new List<string>();
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        while (queue.Count > 0)
        {
            var node = queue.Dequeue();
            if (node == null)
            {
                output.Add("#");
                continue;
            }
            output.Add(node.val.ToString());
            queue.Enqueue(node.left);
            queue.Enqueue(node.right);
        }
        return string.Join(",", output);
    }

    // Decodes your encoded data to tree.
    public TreeNode deserialize(string data)
    {
        if (string.IsNullOrEmpty(data)) return null;
        var tokens = data.Split(',');
        var root = new TreeNode(int.Parse(tokens[0]));
        var queue = new Queue<TreeNode>();
        queue.Enqueue(root);
        int i = 1;
        while (queue.Count > 0)
        {
            var node = queue.Dequeue();
            // The next two tokens are this node's left and right child.
            if (tokens[i] != "#")
            {
                node.left = new TreeNode(int.Parse(tokens[i]));
                queue.Enqueue(node.left);
            }
            if (tokens[i + 1] != "#")
            {
                node.right = new TreeNode(int.Parse(tokens[i + 1]));
                queue.Enqueue(node.right);
            }
            i += 2;
        }
        return root;
    }
}
