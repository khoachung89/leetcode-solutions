public class Solution
{
    public long PutMarbles(int[] weights, int k)
    {
        int n = weights.Length;
        long[] pairs = new long[Math.Max(0, n - 1)];
        for (int i = 0; i + 1 < n; i++) pairs[i] = (long)weights[i] + weights[i + 1];
        Array.Sort(pairs);
        long diff = 0;
        for (int i = 0; i < k - 1; i++)
        {
            diff += pairs[pairs.Length - 1 - i] - pairs[i];
        }
        return diff;
    }
}
