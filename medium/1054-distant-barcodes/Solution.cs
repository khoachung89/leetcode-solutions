public class Solution
{
    public int[] RearrangeBarcodes(int[] barcodes)
    {
        var count = new Dictionary<int, int>();
        foreach (int b in barcodes) count[b] = count.GetValueOrDefault(b) + 1;
        int n = barcodes.Length;
        var result = new int[n];
        int pos = 0; // fill indexes 0, 2, 4, ... then 1, 3, 5, ...
        // most frequent value first: it fits in the even slots without wrapping
        foreach (int value in count.Keys.OrderByDescending(v => count[v]).ThenBy(v => v))
        {
            for (int k = count[value]; k > 0; k--)
            {
                result[pos] = value;
                pos += 2;
                if (pos >= n) pos = 1;
            }
        }
        return result;
    }
}
