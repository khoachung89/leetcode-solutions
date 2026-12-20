public class Solution
{
    public int NumTrees(int n)
    {
        // count[k] = number of BST shapes with k nodes (long: products stay exact)
        var count = new long[n + 1];
        count[0] = 1;
        for (int k = 1; k <= n; k++)
        {
            for (int left = 0; left < k; left++)
            {
                // left subtree size when the root is the (left+1)-th value
                count[k] += count[left] * count[k - 1 - left];
            }
        }
        return (int)count[n];
    }
}
