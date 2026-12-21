public class Solution
{
    public int MinDeletion(string s, int k)
    {
        var count = new Dictionary<char, int>();
        foreach (char ch in s) count[ch] = count.GetValueOrDefault(ch) + 1;
        var freq = count.Values.OrderBy(x => x).ToList();
        int deleted = 0;
        for (int i = 0; i < freq.Count - k; i++) deleted += freq[i]; // drop the rarest letters
        return deleted;
    }
}
