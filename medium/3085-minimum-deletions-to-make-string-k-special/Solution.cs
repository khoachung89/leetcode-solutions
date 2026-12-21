public class Solution
{
    public int MinimumDeletions(string word, int k)
    {
        var count = new int[26];
        foreach (char ch in word) count[ch - 'a']++;
        int[] freqs = count.Where(f => f > 0).ToArray();
        int best = word.Length;
        // try each existing frequency as the smallest one we keep
        foreach (int low in freqs)
        {
            int deleted = 0;
            foreach (int f in freqs)
            {
                if (f < low) deleted += f; // too rare: remove the letter entirely
                else if (f > low + k) deleted += f - (low + k); // too common: trim down to low + k
            }
            best = Math.Min(best, deleted);
        }
        return best;
    }
}
