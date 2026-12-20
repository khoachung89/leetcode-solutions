public class Solution
{
    public int MaxRepeating(string sequence, string word)
    {
        // If word repeated k times is a substring, so is word repeated k - 1 times,
        // so grow k until the repetition is no longer found.
        int k = 0;
        var rep = new System.Text.StringBuilder(word);
        while (sequence.Contains(rep.ToString(), StringComparison.Ordinal))
        {
            k++;
            rep.Append(word);
        }
        return k;
    }
}
