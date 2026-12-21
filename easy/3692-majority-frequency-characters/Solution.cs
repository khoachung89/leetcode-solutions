public class Solution
{
    public string MajorityFrequencyGroup(string s)
    {
        var freq = new int[26];
        foreach (char ch in s) freq[ch - 'a']++;
        var groups = new Dictionary<int, List<char>>();
        for (int c = 0; c < 26; c++)
        {
            if (freq[c] == 0) continue;
            if (!groups.ContainsKey(freq[c])) groups[freq[c]] = new List<char>();
            groups[freq[c]].Add((char)('a' + c));
        }
        // Most characters wins; on a tie the larger frequency wins.
        int best = -1;
        foreach (var (f, chars) in groups)
        {
            if (best == -1) { best = f; continue; }
            int size = groups[best].Count;
            if (chars.Count > size || (chars.Count == size && f > best)) best = f;
        }
        return new string(groups[best].ToArray());
    }
}
