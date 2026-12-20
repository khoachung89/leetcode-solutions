public class Solution
{
    public int[] FindThePrefixCommonArray(int[] A, int[] B)
    {
        int n = A.Length;
        var seen = new int[n + 1]; // how many of the two prefixes contain each value
        int common = 0;
        var ans = new int[n];
        for (int i = 0; i < n; i++)
        {
            if (++seen[A[i]] == 2) common++;
            if (++seen[B[i]] == 2) common++;
            ans[i] = common;
        }
        return ans;
    }
}
