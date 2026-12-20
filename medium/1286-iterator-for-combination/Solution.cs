public class CombinationIterator
{
    private readonly string chars;
    private readonly int k;
    // idx holds the positions of the next combination to return (always increasing).
    private readonly int[] idx;
    private bool hasMore;

    public CombinationIterator(string characters, int combinationLength)
    {
        chars = characters;
        k = combinationLength;
        idx = new int[k];
        for (int i = 0; i < k; i++) idx[i] = i;
        hasMore = k <= chars.Length;
    }

    public string Next()
    {
        var sb = new System.Text.StringBuilder(k);
        foreach (int i in idx) sb.Append(chars[i]);
        Advance();
        return sb.ToString();
    }

    public bool HasNext() => hasMore;

    private void Advance()
    {
        int n = chars.Length;
        // Find the rightmost position that can still move right.
        int i = k - 1;
        while (i >= 0 && idx[i] == n - k + i) i--;
        if (i < 0)
        {
            hasMore = false; // that was the last combination
            return;
        }
        idx[i]++;
        for (int j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1; // restart as low as possible
    }
}
