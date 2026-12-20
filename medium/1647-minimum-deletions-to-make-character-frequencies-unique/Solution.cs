public class Solution
{
    public int MinDeletions(string s)
    {
        var count = new int[26];
        foreach (char c in s) count[c - 'a']++;
        var freqs = count.Where(c => c > 0).OrderByDescending(c => c).ToList();
        int deletions = 0;
        int allowed = s.Length; // the highest count the next letter may keep
        foreach (int f in freqs)
        {
            int keep = Math.Min(f, allowed);
            deletions += f - keep;
            allowed = Math.Max(keep - 1, 0);
        }
        return deletions;
    }
}
