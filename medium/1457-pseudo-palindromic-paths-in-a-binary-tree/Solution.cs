public class Solution
{
    public int PseudoPalindromicPaths(TreeNode root)
    {
        if (root == null) return 0;
        int count = 0;
        // Bit d of mask = parity of how many times digit d appears on the path so far.
        var stack = new Stack<(TreeNode node, int mask)>();
        stack.Push((root, 0));
        while (stack.Count > 0)
        {
            var (node, parent) = stack.Pop();
            int mask = parent ^ (1 << node.val);
            if (node.left == null && node.right == null)
            {
                // Palindrome permutation: at most one digit with an odd count.
                if ((mask & (mask - 1)) == 0) count++;
                continue;
            }
            if (node.left != null) stack.Push((node.left, mask));
            if (node.right != null) stack.Push((node.right, mask));
        }
        return count;
    }
}
