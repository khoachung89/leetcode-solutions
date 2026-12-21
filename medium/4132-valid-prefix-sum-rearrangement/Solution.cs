public class Solution
{
    public int[] RearrangeArray(int[] nums, long k)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        long prefix = 0; // sums reach 1e14, so they need 64 bits
        for (int i = 0; i < n; i++)
        {
            prefix += a[i];
            if (prefix != k) continue;
            // The sorted order hits k exactly at index i.
            if (i == n - 1) return new int[0]; // the whole sum is k: every order ends there
            if (a[n - 1] != a[i])
            {
                // Put a larger value at i: this prefix jumps past k and stays above it.
                (a[i], a[n - 1]) = (a[n - 1], a[i]);
                return a;
            }
            if (a[0] == a[i]) return new int[0]; // all values equal and k is a multiple reached on the way
            // a[i..] all equal v > a[0]: moving the smallest value to the end skips over k.
            var result = new int[n];
            Array.Copy(a, 1, result, 0, n - 1);
            result[n - 1] = a[0];
            return result;
        }
        return a;
    }
}
