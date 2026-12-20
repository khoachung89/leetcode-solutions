public class Solution
{
    public bool FindRotation(int[][] mat, int[][] target)
    {
        int n = mat.Length;
        // ok[r] stays true while rotation by r * 90 degrees clockwise still matches.
        var ok = new[] { true, true, true, true };
        for (int i = 0; i < n; i++)
        {
            for (int j = 0; j < n; j++)
            {
                int t = target[i][j];
                if (mat[i][j] != t) ok[0] = false;
                if (mat[n - 1 - j][i] != t) ok[1] = false; // 90 degrees
                if (mat[n - 1 - i][n - 1 - j] != t) ok[2] = false; // 180 degrees
                if (mat[j][n - 1 - i] != t) ok[3] = false; // 270 degrees
            }
        }
        return ok[0] || ok[1] || ok[2] || ok[3];
    }
}
