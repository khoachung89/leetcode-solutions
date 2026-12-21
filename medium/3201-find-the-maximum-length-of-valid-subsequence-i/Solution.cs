public class Solution
{
    public int MaximumLength(int[] nums)
    {
        // A valid subsequence has every neighbour sum of the same parity:
        // all even sums -> all values share one parity; all odd sums -> parities alternate.
        int even = 0, odd = 0;
        int alt = 0;   // longest alternating-parity subsequence, built greedily
        int last = -1; // parity of the last value taken into alt
        foreach (int x in nums)
        {
            int p = x & 1;
            if (p == 0) even++; else odd++;
            if (p != last)
            {
                alt++;
                last = p;
            }
        }
        return Math.Max(even, Math.Max(odd, alt));
    }
}
