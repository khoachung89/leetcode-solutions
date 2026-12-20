/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public IList<int> FlipMatchVoyage(TreeNode root, int[] voyage)
    {
        // Walk the tree in preorder, letting voyage decide the order. Each node must be the next
        // voyage value. If its right child is the value after it while a left child exists,
        // flipping is the only way to match, so flip it (visit right first). Values are distinct,
        // so every choice is forced and the flips found are the fewest possible.
        var flips = new List<int>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        int i = 0;
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node.val != voyage[i]) return new List<int> { -1 };
            i++;
            if (node.left != null && node.right != null && node.right.val == voyage[i])
            {
                flips.Add(node.val);
                stack.Push(node.left);
                stack.Push(node.right); // right is popped first
            }
            else
            {
                if (node.right != null) stack.Push(node.right);
                if (node.left != null) stack.Push(node.left);
            }
        }
        return flips;
    }
}
