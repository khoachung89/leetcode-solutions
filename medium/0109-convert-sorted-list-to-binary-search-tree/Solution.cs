/**
 * Definitions provided by tools/cs/Structures.cs:
 * public class ListNode { public int val; public ListNode next; }
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    private ListNode cur; // next list node to place; consumed in inorder order

    public TreeNode SortedListToBST(ListNode head)
    {
        int n = 0;
        for (var node = head; node != null; node = node.next) n++;
        cur = head;
        return Build(0, n - 1); // recursion depth is only O(log n)
    }

    // Balanced BST for list positions lo..hi (inclusive), built in inorder.
    private TreeNode Build(int lo, int hi)
    {
        if (lo > hi) return null;
        int mid = (lo + hi) / 2;
        var left = Build(lo, mid - 1); // consumes positions lo..mid-1
        var root = new TreeNode(cur.val); // cur is now exactly position mid
        cur = cur.next;
        root.left = left;
        root.right = Build(mid + 1, hi); // consumes positions mid+1..hi
        return root;
    }
}
