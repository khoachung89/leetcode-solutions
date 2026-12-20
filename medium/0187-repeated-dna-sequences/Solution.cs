public class Solution
{
    public IList<string> FindRepeatedDnaSequences(string s)
    {
        // Each base fits in 2 bits, so a 10-letter window is a 20-bit integer
        // that we can roll forward in O(1) per step.
        const int L = 10;
        var result = new List<string>();
        if (s.Length <= L) return result;
        int mask = (1 << (2 * L)) - 1;
        int window = 0;
        var seen = new HashSet<int>();
        var added = new HashSet<int>();
        for (int i = 0; i < s.Length; i++)
        {
            int c = s[i] switch { 'A' => 0, 'C' => 1, 'G' => 2, _ => 3 };
            window = ((window << 2) | c) & mask;
            if (i < L - 1) continue;
            if (!seen.Add(window) && added.Add(window))
                result.Add(s.Substring(i - L + 1, L));
        }
        return result;
    }
}
