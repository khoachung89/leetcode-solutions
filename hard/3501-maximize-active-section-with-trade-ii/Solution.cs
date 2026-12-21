public class Solution
{
    public IList<int> MaxActiveSectionsAfterTrade(string s, int[][] queries)
    {
        int n = s.Length;
        int ones = 0;
        var starts = new List<int>();
        var ends = new List<int>(); // the maximal blocks of '0's, as [start, end]
        for (int i = 0; i < n;)
        {
            if (s[i] == '0')
            {
                int j = i;
                while (j < n && s[j] == '0') j++;
                starts.Add(i);
                ends.Add(j - 1);
                i = j;
            }
            else
            {
                ones++;
                i++;
            }
        }
        int m = starts.Count;
        var lens = new int[m];
        for (int i = 0; i < m; i++) lens[i] = ends[i] - starts[i] + 1;

        // pair[i] = lens[i] + lens[i + 1]; sparse table for range maximum
        var pair = new int[Math.Max(0, m - 1)];
        for (int i = 0; i + 1 < m; i++) pair[i] = lens[i] + lens[i + 1];
        var table = new List<int[]> { pair };
        for (int step = 1; 2 * step <= pair.Length; step *= 2)
        {
            var prev = table[table.Count - 1];
            var next = new int[prev.Length - step];
            for (int i = 0; i < next.Length; i++) next[i] = Math.Max(prev[i], prev[i + step]);
            table.Add(next);
        }

        int RangeMax(int lo, int hi)
        {
            if (lo > hi) return 0;
            int lvl = 31 - System.Numerics.BitOperations.LeadingZeroCount((uint)(hi - lo + 1));
            return Math.Max(table[lvl][lo], table[lvl][hi - (1 << lvl) + 1]);
        }

        // first index with list[idx] >= x (list sorted ascending)
        int LowerBound(List<int> list, int x)
        {
            int lo = 0, hi = list.Count;
            while (lo < hi)
            {
                int mid = (lo + hi) / 2;
                if (list[mid] < x) lo = mid + 1;
                else hi = mid;
            }
            return lo;
        }

        var answer = new List<int>(queries.Length);
        foreach (var q in queries)
        {
            int l = q[0], r = q[1];
            int a = LowerBound(ends, l); // first zero run reaching into [l, r]
            int b = LowerBound(starts, r + 1) - 1; // last zero run starting inside [l, r]
            int gain = 0;
            if (b - a >= 1)
            {
                int lenA = ends[a] - Math.Max(starts[a], l) + 1; // first run, clipped at l
                int lenB = Math.Min(ends[b], r) - starts[b] + 1; // last run, clipped at r
                if (b == a + 1) gain = lenA + lenB;
                else gain = Math.Max(Math.Max(lenA + lens[a + 1], lens[b - 1] + lenB), RangeMax(a + 1, b - 2));
            }
            answer.Add(ones + gain);
        }
        return answer;
    }
}
