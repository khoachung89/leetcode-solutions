public class Solution
{
    public int MaxEnvelopes(int[][] envelopes)
    {
        // Width ascending; for equal widths, height descending so that two
        // envelopes of the same width can never both join an increasing run.
        Array.Sort(envelopes, (a, b) => a[0] != b[0] ? a[0].CompareTo(b[0]) : b[1].CompareTo(a[1]));
        // tails[k] = smallest last height of a strictly increasing run of length k + 1.
        var tails = new int[envelopes.Length];
        int len = 0;
        foreach (var e in envelopes)
        {
            int h = e[1];
            int lo = 0, hi = len;
            while (lo < hi) // first index with tails[index] >= h
            {
                int mid = (lo + hi) >> 1;
                if (tails[mid] < h) lo = mid + 1;
                else hi = mid;
            }
            tails[lo] = h;
            if (lo == len) len++;
        }
        return len;
    }
}
