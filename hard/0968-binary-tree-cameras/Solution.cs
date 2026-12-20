public class Solution
{
    private const int Uncovered = 0, Camera = 1, Covered = 2;

    public int MinCameraCover(TreeNode root)
    {
        // Greedy from the leaves up: put a camera on the parent of an uncovered node.
        // Iterative post-order (deep trees would overflow a recursive version).
        var order = new List<TreeNode>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            order.Add(node);
            if (node.left != null) stack.Push(node.left);
            if (node.right != null) stack.Push(node.right);
        }

        var state = new Dictionary<TreeNode, int>(); // missing child counts as Covered
        int cameras = 0;
        for (int i = order.Count - 1; i >= 0; i--) // children before parents
        {
            var node = order[i];
            int left = node.left != null ? state[node.left] : Covered;
            int right = node.right != null ? state[node.right] : Covered;
            if (left == Uncovered || right == Uncovered)
            {
                cameras++;
                state[node] = Camera;
            }
            else if (left == Camera || right == Camera)
            {
                state[node] = Covered;
            }
            else
            {
                state[node] = Uncovered; // let the parent cover it
            }
        }
        if (state[root] == Uncovered) cameras++;
        return cameras;
    }
}
