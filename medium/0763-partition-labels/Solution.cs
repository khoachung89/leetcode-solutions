public class Solution
{
    public IList<int> PartitionLabels(string s)
    {
        var last = new int[26]; // last index of every letter
        for (int i = 0; i < s.Length; i++) last[s[i] - 'a'] = i;
        var sizes = new List<int>();
        int start = 0, end = 0;
        for (int i = 0; i < s.Length; i++)
        {
            end = Math.Max(end, last[s[i] - 'a']); // the current part must reach this far
            if (i == end)
            {
                sizes.Add(end - start + 1);
                start = i + 1;
            }
        }
        return sizes;
    }
}
