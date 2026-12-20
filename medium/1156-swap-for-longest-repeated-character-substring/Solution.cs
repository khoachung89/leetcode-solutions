public class Solution
{
    public int MaxRepOpt1(string text)
    {
        var total = new int[26];
        foreach (char ch in text) total[ch - 'a']++;
        // Runs of equal characters: (char, length).
        var chars = new List<char>();
        var lengths = new List<int>();
        foreach (char ch in text)
        {
            if (chars.Count > 0 && chars[chars.Count - 1] == ch) lengths[lengths.Count - 1]++;
            else
            {
                chars.Add(ch);
                lengths.Add(1);
            }
        }

        int best = 0;
        for (int i = 0; i < chars.Count; i++)
        {
            // Extend one run by one: swap in a copy of the char from elsewhere, if there is one.
            best = Math.Max(best, Math.Min(lengths[i] + 1, total[chars[i] - 'a']));
            // Join two runs of the same char split by exactly one other character.
            if (i > 0 && i < chars.Count - 1 && lengths[i] == 1 && chars[i - 1] == chars[i + 1])
            {
                int joined = lengths[i - 1] + lengths[i + 1];
                best = Math.Max(best, Math.Min(joined + 1, total[chars[i - 1] - 'a']));
            }
        }
        return best;
    }
}
