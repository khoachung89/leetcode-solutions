public class Solution
{
    // prefix[i] = w[0] + ... + w[i]: index i owns the tickets prefix[i-1] .. prefix[i]-1.
    private readonly long[] prefix;

    public Solution(int[] w)
    {
        prefix = new long[w.Length];
        long total = 0;
        for (int i = 0; i < w.Length; i++)
        {
            total += w[i];
            prefix[i] = total;
        }
    }

    public int PickIndex()
    {
        long ticket = Random.Shared.NextInt64(prefix[^1]); // uniform in 0 .. total-1
        // Binary search: first index whose running sum passes the ticket.
        int lo = 0, hi = prefix.Length - 1;
        while (lo < hi)
        {
            int mid = (lo + hi) / 2;
            if (prefix[mid] > ticket) hi = mid;
            else lo = mid + 1;
        }
        return lo;
    }
}
