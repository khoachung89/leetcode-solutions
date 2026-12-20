public class Solution
{
    public int MaxScore(string s)
    {
        int onesRight = s.Count(c => c == '1'); // ones in the right part (starts as the whole string)
        int zerosLeft = 0, best = 0;
        for (int i = 0; i < s.Length - 1; i++)
        {
            // the cut goes after s[i]; both parts stay non-empty
            if (s[i] == '0') zerosLeft++;
            else onesRight--;
            best = Math.Max(best, zerosLeft + onesRight);
        }
        return best;
    }
}
