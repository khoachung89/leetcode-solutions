using System.Text;

public class Solution
{
    public string FrequencySort(string s)
    {
        var count = new Dictionary<char, int>();
        foreach (char ch in s)
        {
            count.TryGetValue(ch, out int c);
            count[ch] = c + 1;
        }
        // buckets[f] = characters that occur exactly f times (f is at most s.Length).
        var buckets = new List<char>[s.Length + 1];
        foreach (var (ch, f) in count)
        {
            buckets[f] ??= new List<char>();
            buckets[f].Add(ch);
        }
        var sb = new StringBuilder(s.Length);
        for (int f = s.Length; f > 0; f--)
        {
            if (buckets[f] == null) continue;
            foreach (char ch in buckets[f]) sb.Append(ch, f);
        }
        return sb.ToString();
    }
}
