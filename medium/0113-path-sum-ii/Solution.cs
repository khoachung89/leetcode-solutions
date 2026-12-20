public class Solution
{
    private readonly IList<IList<int>> result = new List<IList<int>>();
    private readonly List<int> path = new List<int>();

    public IList<IList<int>> PathSum(TreeNode root, int targetSum)
    {
        result.Clear();
        path.Clear();
        Dfs(root, targetSum);
        return result;
    }

    private void Dfs(TreeNode node, int need)
    {
        if (node == null) return;
        path.Add(node.val); // choose
        need -= node.val;
        if (node.left == null && node.right == null)
        {
            if (need == 0) result.Add(new List<int>(path)); // snapshot, the path keeps changing
        }
        else
        {
            Dfs(node.left, need);
            Dfs(node.right, need);
        }
        path.RemoveAt(path.Count - 1); // undo the choice before going back up
    }
}
