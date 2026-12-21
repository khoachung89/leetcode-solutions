public class Solution
{
    public long MaximumMedianSum(int[] nums)
    {
        var a = (int[])nums.Clone();
        Array.Sort(a);
        int n = a.Length;
        long sum = 0;
        // each triple: one of the smallest leftovers + the two largest; keep the second largest
        for (int i = n - 2; i >= n / 3; i -= 2) sum += a[i];
        return sum;
    }
}
