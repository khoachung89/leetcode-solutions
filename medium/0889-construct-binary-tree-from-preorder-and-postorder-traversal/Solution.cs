/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private int[] pre;
    private Dictionary<int, int> pos;

    public TreeNode ConstructFromPrePost(int[] preorder, int[] postorder)
    {
        pre = preorder;
        pos = new Dictionary<int, int>();
        for (int i = 0; i < postorder.Length; i++) pos[postorder[i]] = i;
        return Build(0, 0, preorder.Length);
    }

    private TreeNode Build(int preLo, int postLo, int size)
    {
        if (size == 0) return null;
        var root = new TreeNode(pre[preLo]);
        if (size == 1) return root;
        // pre[preLo + 1] roots the left subtree; it is that subtree's last node in postorder.
        int leftSize = pos[pre[preLo + 1]] - postLo + 1;
        root.left = Build(preLo + 1, postLo, leftSize);
        root.right = Build(preLo + 1 + leftSize, postLo + leftSize, size - 1 - leftSize);
        return root;
    }
}
