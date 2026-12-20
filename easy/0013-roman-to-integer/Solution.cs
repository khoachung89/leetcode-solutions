public class Solution
{
    private static readonly Dictionary<char, int> Value = new()
    {
        ['I'] = 1, ['V'] = 5, ['X'] = 10, ['L'] = 50, ['C'] = 100, ['D'] = 500, ['M'] = 1000,
    };

    public int RomanToInt(string s)
    {
        int total = 0;
        for (int i = 0; i < s.Length; i++)
        {
            int v = Value[s[i]];
            // A smaller symbol before a larger one is subtracted (IV, IX, XL, ...).
            if (i + 1 < s.Length && v < Value[s[i + 1]]) total -= v;
            else total += v;
        }
        return total;
    }
}
