public class Solution
{
    private int[] ones = Array.Empty<int>();
    private long enc, flat;

    public long MinCost(string s, int encCost, int flatCost)
    {
        int n = s.Length;
        ones = new int[n + 1]; // prefix counts of sensitive positions
        for (int i = 0; i < n; i++) ones[i + 1] = ones[i] + (s[i] == '1' ? 1 : 0);
        enc = encCost;
        flat = flatCost;
        return Best(0, n);
    }

    private long Best(int lo, int length)
    {
        long x = ones[lo + length] - ones[lo];
        long keep = x == 0 ? flat : length * x * enc;
        if (length % 2 == 1) return keep; // odd segments cannot be split
        int half = length / 2;
        return Math.Min(keep, Best(lo, half) + Best(lo + half, half));
    }
}
