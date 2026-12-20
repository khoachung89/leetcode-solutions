public class Solution
{
    public int MinIncrements(int n, int[] cost)
    {
        var c = new int[n + 1]; // 1-indexed: children of node i are 2i and 2i + 1
        Array.Copy(cost, 0, c, 1, n);
        int ops = 0;
        for (int i = n / 2; i >= 1; i--)
        {
            int left = c[2 * i], right = c[2 * i + 1];
            ops += Math.Abs(left - right);
            c[i] += Math.Max(left, right);
        }
        return ops;
    }
}
