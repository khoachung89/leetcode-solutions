public class Solution
{
    public int[] CountBits(int n)
    {
        // i and i >> 1 share every bit except the lowest one.
        var ans = new int[n + 1];
        for (int i = 1; i <= n; i++) ans[i] = ans[i >> 1] + (i & 1);
        return ans;
    }
}
