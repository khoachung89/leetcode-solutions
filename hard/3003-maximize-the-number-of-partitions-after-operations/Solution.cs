using System.Numerics;

public class Solution
{
    public int MaxPartitionsAfterOperations(string s, int k)
    {
        int n = s.Length;
        int[] chars = s.Select(ch => ch - 'a').ToArray();
        // order[p]: positions of the first occurrence of each letter in s[p..], increasing
        var order = new int[n + 1][];
        order[n] = Array.Empty<int>();
        for (int p = n - 1; p >= 0; p--)
        {
            var list = new List<int> { p };
            foreach (int q in order[p + 1]) if (chars[q] != chars[p]) list.Add(q);
            order[p] = list.ToArray();
        }

        // first index j >= p where s[p..j] together with mask exceeds k letters
        int EndFrom(int p, int mask)
        {
            int count = BitOperations.PopCount((uint)mask);
            foreach (int pos in order[p])
            {
                if (((mask >> chars[pos]) & 1) == 0 && ++count > k) return pos;
            }
            return n;
        }

        // suf[i]: partitions of s[i..] when a fresh partition starts at i
        var suf = new int[n + 1];
        for (int i = n - 1; i >= 0; i--) suf[i] = 1 + suf[EndFrom(i, 0)];

        int best = suf[0]; // no change at all
        int done = 0, cur = 0; // partitions closed before the current one, letters of the current one
        for (int i = 0; i < n; i++)
        {
            int bit = 1 << chars[i];
            if ((cur & bit) == 0 && BitOperations.PopCount((uint)cur) == k)
            {
                done++;
                cur = 0;
            }
            int size = BitOperations.PopCount((uint)cur);
            for (int c = 0; c < 26; c++)
            {
                int cb = 1 << c;
                int total = (cur & cb) != 0 || size < k
                    ? done + 1 + suf[EndFrom(i + 1, cur | cb)] // the new letter joins the current partition
                    : done + 2 + suf[EndFrom(i + 1, cb)];      // it closes the current one and opens another at i
                best = Math.Max(best, total);
            }
            cur |= bit;
        }
        return best;
    }
}
