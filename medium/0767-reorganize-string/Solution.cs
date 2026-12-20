public class Solution
{
    public string ReorganizeString(string s)
    {
        int n = s.Length;
        var count = new int[26];
        foreach (char c in s) count[c - 'a']++;
        int top = 0;
        for (int c = 1; c < 26; c++) if (count[c] > count[top]) top = c;
        if (count[top] > (n + 1) / 2) return ""; // the commonest letter cannot be kept apart
        // Fill the even slots 0, 2, 4, ... first, then the odd ones, starting with the
        // commonest letter: copies of one letter then never land next to each other.
        var res = new char[n];
        int i = 0;
        var letters = new List<int> { top };
        for (int c = 0; c < 26; c++) if (c != top) letters.Add(c);
        foreach (int c in letters)
        {
            for (int k = 0; k < count[c]; k++)
            {
                if (i >= n) i = 1;
                res[i] = (char)('a' + c);
                i += 2;
            }
        }
        return new string(res);
    }
}
