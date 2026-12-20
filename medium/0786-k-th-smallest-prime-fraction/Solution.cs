public class Solution
{
    public int[] KthSmallestPrimeFraction(int[] arr, int k)
    {
        int n = arr.Length;
        double lo = 0, hi = 1;
        while (true)
        {
            double mid = (lo + hi) / 2;
            // Count fractions arr[i]/arr[j] <= mid and keep the largest of them.
            int count = 0, p = 0, q = 1, j = 1;
            for (int i = 0; i < n - 1; i++)
            {
                while (j < n && arr[i] > mid * arr[j]) j++;
                count += n - j;
                if (j < n && (long)p * arr[j] < (long)q * arr[i])
                {
                    p = arr[i];
                    q = arr[j];
                }
            }
            if (count == k) return new[] { p, q };
            if (count < k) lo = mid;
            else hi = mid;
        }
    }
}
