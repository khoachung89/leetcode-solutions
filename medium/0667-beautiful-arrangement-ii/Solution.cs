public class Solution
{
    public int[] ConstructArray(int n, int k)
    {
        var result = new int[n];
        int idx = 0;
        // 1, 2, ..., n-k-1 only uses the difference 1.
        for (int v = 1; v < n - k; v++) result[idx++] = v;
        // Then zigzag over n-k..n: lo, hi, lo+1, hi-1, ... gives differences k, k-1, ..., 1.
        int lo = n - k, hi = n;
        while (lo <= hi)
        {
            result[idx++] = lo++;
            if (lo <= hi) result[idx++] = hi--;
        }
        return result;
    }
}
