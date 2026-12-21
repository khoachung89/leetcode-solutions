public class Solution
{
    public int[] BalancedSplits(string s, string[] queries)
    {
        int n = s.Length;
        var first = new int[26];
        var last = new int[26];
        Array.Fill(first, -1);
        Array.Fill(last, -1);
        for (int i = 0; i < n; i++)
        {
            int c = s[i] - 'a';
            if (first[c] < 0) first[c] = i;
            last[c] = i;
        }
        int Solve(int lo, int hi)
        {
            var letters = new List<int>();
            for (int c = lo; c <= hi; c++) if (first[c] >= 0) letters.Add(c);
            // f(i) = left distinct - right distinct never decreases and only changes at a
            // first or last occurrence, so the first zero is at 0 or at one of those.
            var cands = new SortedSet<int> { 0 };
            foreach (int c in letters) { cands.Add(first[c]); cands.Add(last[c]); }
            foreach (int i in cands)
            {
                if (i > n - 2) break;
                int left = 0, right = 0;
                foreach (int c in letters)
                {
                    if (first[c] <= i) left++;
                    if (last[c] > i) right++;
                }
                if (left == right) return i;
                if (left > right) break; // f only grows from here
            }
            return -1;
        }
        var memo = new Dictionary<string, int>();
        var ans = new int[queries.Length];
        for (int j = 0; j < queries.Length; j++)
        {
            string q = queries[j];
            if (!memo.TryGetValue(q, out int r))
            {
                r = Solve(q[0] - 'a', q[1] - 'a');
                memo[q] = r;
            }
            ans[j] = r;
        }
        return ans;
    }
}
