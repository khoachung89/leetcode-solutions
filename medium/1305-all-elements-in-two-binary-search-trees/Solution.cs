public class Solution
{
    public IList<int> GetAllElements(TreeNode root1, TreeNode root2)
    {
        var a = Inorder(root1);
        var b = Inorder(root2);
        // Merge the two sorted lists, as in merge sort.
        var res = new List<int>(a.Count + b.Count);
        int i = 0, j = 0;
        while (i < a.Count && j < b.Count)
        {
            if (a[i] <= b[j]) res.Add(a[i++]);
            else res.Add(b[j++]);
        }
        while (i < a.Count) res.Add(a[i++]);
        while (j < b.Count) res.Add(b[j++]);
        return res;
    }

    // Iterative in-order walk: a BST yields its values in sorted order.
    private static List<int> Inorder(TreeNode root)
    {
        var output = new List<int>();
        var stack = new Stack<TreeNode>();
        var node = root;
        while (stack.Count > 0 || node != null)
        {
            while (node != null)
            {
                stack.Push(node);
                node = node.left;
            }
            node = stack.Pop();
            output.Add(node.val);
            node = node.right;
        }
        return output;
    }
}
