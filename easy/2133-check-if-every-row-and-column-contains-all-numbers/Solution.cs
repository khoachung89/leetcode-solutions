public class Solution
{
    public bool CheckValid(int[][] matrix)
    {
        int n = matrix.Length;
        for (int i = 0; i < n; i++)
        {
            var rowSeen = new bool[n + 1];
            var colSeen = new bool[n + 1];
            for (int j = 0; j < n; j++)
            {
                int r = matrix[i][j], c = matrix[j][i];
                if (rowSeen[r] || colSeen[c]) return false;
                rowSeen[r] = true;
                colSeen[c] = true;
            }
        }
        return true;
    }
}
