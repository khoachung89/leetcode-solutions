public class Solution
{
    private int pairs;
    private int dist;

    public int CountPairs(TreeNode root, int distance)
    {
        pairs = 0;
        dist = distance;
        Dfs(root);
        return pairs;
    }

    // cnt[d] = number of leaves at depth d below node (d <= distance).
    private int[] Dfs(TreeNode node)
    {
        var cnt = new int[dist + 1];
        if (node == null) return cnt;
        if (node.left == null && node.right == null)
        {
            cnt[0] = 1;
            return cnt;
        }
        var left = Dfs(node.left);
        var right = Dfs(node.right);
        for (int i = 0; i < dist; i++)
        {
            if (left[i] == 0) continue;
            for (int j = 0; j < dist - 1 - i; j++) pairs += left[i] * right[j];
        }
        for (int d = 0; d < dist; d++) cnt[d + 1] = left[d] + right[d];
        return cnt;
    }
}
