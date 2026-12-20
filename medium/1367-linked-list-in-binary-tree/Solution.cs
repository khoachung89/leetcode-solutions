/**
 * Definitions (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public bool IsSubPath(ListNode head, TreeNode root)
    {
        // The list is the pattern: copy its values and build the KMP failure table.
        var pat = new List<int>();
        for (var p = head; p != null; p = p.next) pat.Add(p.val);
        int m = pat.Count;
        var fail = new int[m];
        for (int i = 1, k = 0; i < m; i++)
        {
            while (k > 0 && pat[i] != pat[k]) k = fail[k - 1];
            if (pat[i] == pat[k]) k++;
            fail[i] = k;
        }

        // DFS over the tree; each entry carries how much of the pattern
        // is matched on the path from the root down to (not including) the node.
        var stack = new Stack<(TreeNode node, int k)>();
        stack.Push((root, 0));
        while (stack.Count > 0)
        {
            var (node, k) = stack.Pop();
            if (node == null) continue;
            while (k > 0 && node.val != pat[k]) k = fail[k - 1];
            if (node.val == pat[k]) k++;
            if (k == m) return true;
            stack.Push((node.left, k));
            stack.Push((node.right, k));
        }
        return false;
    }
}
