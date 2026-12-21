public class Solution
{
    public bool AreSimilar(int[][] mat, int k)
    {
        int n = mat[0].Length;
        k %= n;
        foreach (var row in mat)
        {
            for (int j = 0; j < n; j++)
            {
                if (row[j] != row[(j + k) % n]) return false;
            }
        }
        return true;
    }
}
