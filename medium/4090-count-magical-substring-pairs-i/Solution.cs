public class Solution
{
    public int CountMagicalPairs(string s)
    {
        int n = s.Length;
        var left = CountsEnding(s); // substrings ending at j
        var rev = s.ToCharArray();
        Array.Reverse(rev);
        var right = CountsEnding(new string(rev));
        Array.Reverse(right); // right[k] = substrings starting at k
        long total = 0;
        for (int j = 0; j + 1 < n; j++)
            for (int d = 1; d <= 26; d++) total += (long)left[j][d] * right[j + 1][d];
        return (int)total;
    }

    // res[j][d] = number of substrings t[i..j] with exactly d distinct letters
    private static int[][] CountsEnding(string t)
    {
        var last = new int[26];
        Array.Fill(last, -1);
        var res = new int[t.Length][];
        for (int j = 0; j < t.Length; j++)
        {
            last[t[j] - 'a'] = j;
            var starts = last.Where(p => p >= 0).OrderByDescending(p => p).ToArray();
            var row = new int[27];
            for (int d = 0; d < starts.Length; d++)
            {
                int lower = d + 1 < starts.Length ? starts[d + 1] : -1;
                row[d + 1] = starts[d] - lower; // i in (lower, starts[d]]
            }
            res[j] = row;
        }
        return res;
    }
}
