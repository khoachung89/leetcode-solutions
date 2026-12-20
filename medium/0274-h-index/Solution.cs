public class Solution
{
    public int HIndex(int[] citations)
    {
        int n = citations.Length;
        // count[c] = papers with c citations; anything above n is capped at n
        var count = new int[n + 1];
        foreach (int c in citations) count[Math.Min(c, n)]++;
        int papers = 0; // papers with at least h citations
        for (int h = n; h >= 0; h--)
        {
            papers += count[h];
            if (papers >= h) return h;
        }
        return 0;
    }
}
