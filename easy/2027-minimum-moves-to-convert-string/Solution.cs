public class Solution
{
    public int MinimumMoves(string s)
    {
        int moves = 0;
        int i = 0;
        while (i < s.Length)
        {
            if (s[i] == 'X')
            {
                moves++; // one move starting here clears s[i..i+2]
                i += 3;
            }
            else
            {
                i++;
            }
        }
        return moves;
    }
}
