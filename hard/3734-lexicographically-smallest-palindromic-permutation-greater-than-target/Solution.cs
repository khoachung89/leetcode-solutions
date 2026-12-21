using System.Text;

public class Solution
{
    public string LexPalindromicPermutation(string s, string target)
    {
        int n = s.Length;
        var cnt = new int[26];
        foreach (char ch in s) cnt[ch - 'a']++;
        var odd = new List<int>();
        for (int c = 0; c < 26; c++) if (cnt[c] % 2 == 1) odd.Add(c);
        if (odd.Count > n % 2) return "";
        string mid = odd.Count > 0 ? ((char)('a' + odd[0])).ToString() : "";
        var half = cnt.Select(c => c / 2).ToArray();
        int h = n / 2;

        string Build(string first)
        {
            var rev = first.ToCharArray();
            Array.Reverse(rev);
            return first + mid + new string(rev);
        }

        // how long a prefix of target the half can copy
        var avail = (int[])half.Clone();
        int p = 0;
        while (p < h && avail[target[p] - 'a'] > 0)
        {
            avail[target[p] - 'a']--;
            p++;
        }
        if (p == h)
        {
            string cand = Build(target.Substring(0, h));
            if (string.CompareOrdinal(cand, target) > 0) return cand;
        }
        // first difference at position i < h with a larger letter there
        for (int i = Math.Min(p, h - 1); i >= 0; i--)
        {
            avail = (int[])half.Clone();
            for (int j = 0; j < i; j++) avail[target[j] - 'a']--;
            int t = target[i] - 'a';
            for (int c = t + 1; c < 26; c++)
            {
                if (avail[c] > 0)
                {
                    avail[c]--;
                    var sb = new StringBuilder(target.Substring(0, i));
                    sb.Append((char)('a' + c));
                    for (int x = 0; x < 26; x++) sb.Append((char)('a' + x), avail[x]);
                    return Build(sb.ToString());
                }
            }
        }
        return "";
    }
}
