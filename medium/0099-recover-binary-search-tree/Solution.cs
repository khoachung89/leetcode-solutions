/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public void RecoverTree(TreeNode root)
    {
        TreeNode first = null, second = null, prev = null, cur = root;
        // Morris in-order traversal: a temporary link from each in-order predecessor
        // back to its successor replaces the stack. All links are removed again.
        while (cur != null)
        {
            if (cur.left != null)
            {
                var pred = cur.left;
                while (pred.right != null && pred.right != cur) pred = pred.right;
                if (pred.right == null)
                {
                    pred.right = cur; // thread, then go down the left subtree
                    cur = cur.left;
                    continue;
                }
                pred.right = null; // left subtree done: remove the thread
            }
            // Visit cur: in-order values should increase.
            if (prev != null && prev.val > cur.val)
            {
                if (first == null) first = prev; // the larger value of the first drop
                second = cur; // the smaller value of the last drop
            }
            prev = cur;
            cur = cur.right;
        }
        (first.val, second.val) = (second.val, first.val);
    }
}
