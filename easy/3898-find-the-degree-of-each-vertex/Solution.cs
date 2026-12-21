public class Solution
{
    public int[] FindDegrees(int[][] matrix)
    {
        var ans = new int[matrix.Length];
        for (int i = 0; i < matrix.Length; i++) ans[i] = matrix[i].Sum();
        return ans;
    }
}
