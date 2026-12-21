public class Solution
{
    public int MaximumLength(string s)
    {
        var top = new int[26][]; // three longest runs per letter, descending
        for (int k = 0; k < 26; k++) top[k] = new int[3];
        int n = s.Length;
        for (int i = 0; i < n;)
        {
            int j = i;
            while (j < n && s[j] == s[i]) j++;
            int run = j - i;
            var t = top[s[i] - 'a'];
            if (run > t[2])
            {
                t[2] = run;
                Array.Sort(t);
                Array.Reverse(t);
            }
            i = j;
        }
        int best = 0;
        foreach (var t in top)
            best = Math.Max(best, Math.Max(t[0] - 2, Math.Max(Math.Min(t[0] - 1, t[1]), t[2])));
        return best > 0 ? best : -1;
    }
}
