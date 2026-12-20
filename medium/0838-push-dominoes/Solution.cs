public class Solution
{
    public string PushDominoes(string dominoes)
    {
        var s = dominoes.ToCharArray();
        int n = s.Length;
        // Pretend there is an 'L' before the start and an 'R' after the end:
        // neither pushes anything into the string.
        int prev = -1;
        char prevC = 'L';
        for (int j = 0; j <= n; j++)
        {
            char c = j < n ? s[j] : 'R';
            if (c == '.') continue;
            if (prevC == c)
            {
                // Same direction on both sides: everything between falls that way.
                for (int i = prev + 1; i < j; i++) s[i] = c;
            }
            else if (prevC == 'R' && c == 'L')
            {
                // Pushed from both sides: the halves fall inward, a middle one stays up.
                int lo = prev + 1, hi = j - 1;
                while (lo < hi)
                {
                    s[lo++] = 'R';
                    s[hi--] = 'L';
                }
            }
            // prevC == 'L' and c == 'R': nothing pushes the dots between them.
            prev = j;
            prevC = c;
        }
        return new string(s);
    }
}
