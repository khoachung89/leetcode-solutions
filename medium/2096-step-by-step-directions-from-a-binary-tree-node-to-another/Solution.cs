using System.Text;

/**
 * Definition for a binary tree node (provided by tools/cs/Structures.cs):
 * public class TreeNode { public int val; public TreeNode left; public TreeNode right; }
 */
public class Solution
{
    public string GetDirections(TreeNode root, int startValue, int destValue)
    {
        // Record each node's parent and the step ('L' or 'R') taken from it (values are unique).
        var parentOf = new Dictionary<int, int>();
        var stepOf = new Dictionary<int, char>();
        var stack = new Stack<TreeNode>();
        stack.Push(root);
        while (stack.Count > 0)
        {
            var node = stack.Pop();
            if (node.left != null) { parentOf[node.left.val] = node.val; stepOf[node.left.val] = 'L'; stack.Push(node.left); }
            if (node.right != null) { parentOf[node.right.val] = node.val; stepOf[node.right.val] = 'R'; stack.Push(node.right); }
        }

        string PathFromRoot(int value)
        {
            var steps = new List<char>();
            while (parentOf.TryGetValue(value, out int parent))
            {
                steps.Add(stepOf[value]);
                value = parent;
            }
            steps.Reverse();
            return new string(steps.ToArray());
        }

        string s = PathFromRoot(startValue), d = PathFromRoot(destValue);
        int common = 0; // shared prefix = the path down to the common ancestor
        while (common < s.Length && common < d.Length && s[common] == d[common]) common++;
        var sb = new StringBuilder();
        sb.Append('U', s.Length - common);
        sb.Append(d, common, d.Length - common);
        return sb.ToString();
    }
}
