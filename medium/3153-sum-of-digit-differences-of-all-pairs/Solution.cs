public class Solution
{
    public long SumDigitDifferences(int[] nums)
    {
        int n = nums.Length;
        var values = (int[])nums.Clone();
        long total = 0;
        while (values[0] > 0)
        {
            var count = new long[10];
            for (int i = 0; i < n; i++)
            {
                count[values[i] % 10]++;
                values[i] /= 10;
            }
            long pairs = 0;
            foreach (long c in count) pairs += c * (n - c);
            total += pairs / 2;
        }
        return total;
    }
}
