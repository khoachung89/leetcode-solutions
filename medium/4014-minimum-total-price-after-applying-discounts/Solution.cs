public class Solution
{
    public double MinPrice(int[] prices, int[] discounts)
    {
        // A discount d on price p saves p * d / 100. Maximise total savings: match the
        // largest discounts with the largest prices, both sorted in decreasing order
        // (rearrangement inequality). Work in integer hundredths, divide once at the end.
        var p = prices.OrderByDescending(x => x).ToArray();
        var d = discounts.OrderByDescending(x => x).ToArray();
        long saved = 0;
        for (int i = 0; i < Math.Min(p.Length, d.Length); i++) saved += (long)p[i] * d[i];
        long sum = 0;
        foreach (int x in prices) sum += x;
        return (sum * 100 - saved) / 100.0;
    }
}
