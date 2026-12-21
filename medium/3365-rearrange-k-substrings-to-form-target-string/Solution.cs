public class Solution
{
    public bool IsPossibleToRearrange(string s, string t, int k)
    {
        int m = s.Length / k;
        var count = new Dictionary<string, int>();
        for (int i = 0; i < s.Length; i += m)
        {
            string p = s.Substring(i, m);
            count[p] = count.GetValueOrDefault(p) + 1;
        }
        for (int i = 0; i < t.Length; i += m)
        {
            string p = t.Substring(i, m);
            int c = count.GetValueOrDefault(p);
            if (c == 0) return false; // t needs a chunk s does not have (any more)
            count[p] = c - 1;
        }
        return true;
    }
}
