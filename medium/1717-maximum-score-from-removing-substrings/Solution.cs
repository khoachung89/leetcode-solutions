public class Solution
{
    public int MaximumGain(string s, int x, int y)
    {
        // Remove the more valuable pair first: first + second scores `big`.
        char first = x >= y ? 'a' : 'b', second = x >= y ? 'b' : 'a';
        int big = Math.Max(x, y), small = Math.Min(x, y);
        int total = 0, cntFirst = 0, cntSecond = 0; // unmatched letters in the current a/b segment
        for (int i = 0; i <= s.Length; i++)
        {
            char c = i < s.Length ? s[i] : '#';
            if (c == first) cntFirst++;
            else if (c == second)
            {
                if (cntFirst > 0) { cntFirst--; total += big; }
                else cntSecond++;
            }
            else
            {
                // What is left looks like second...second first...first: pair them the other way.
                total += Math.Min(cntFirst, cntSecond) * small;
                cntFirst = cntSecond = 0;
            }
        }
        return total;
    }
}
