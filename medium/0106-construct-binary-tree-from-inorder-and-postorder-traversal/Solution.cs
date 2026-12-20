/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public TreeNode BuildTree(int[] inorder, int[] postorder)
    {
        var pos = new Dictionary<int, int>(); // value -> index in inorder
        for (int i = 0; i < inorder.Length; i++) pos[inorder[i]] = i;
        var dummy = new TreeNode(); // the real root becomes dummy.left
        // Each task: build the subtree whose inorder starts at q and postorder starts at p,
        // with `size` nodes, and hang it on `parent` (left or right side).
        var stack = new Stack<(int q, int p, int size, TreeNode parent, bool isLeft)>();
        stack.Push((0, 0, inorder.Length, dummy, true));
        while (stack.Count > 0)
        {
            var (q, p, size, parent, isLeft) = stack.Pop();
            if (size == 0) continue;
            var node = new TreeNode(postorder[p + size - 1]); // last in postorder = root of this range
            if (isLeft) parent.left = node;
            else parent.right = node;
            int k = pos[node.val] - q; // nodes left of the root in inorder = left subtree size
            stack.Push((q, p, k, node, true));
            stack.Push((q + k + 1, p + k, size - 1 - k, node, false));
        }
        return dummy.left;
    }
}
