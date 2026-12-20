public class Solution
{
    public int ScoreOfParentheses(string s)
    {
        int score = 0;
        int depth = 0;
        for (int i = 0; i < s.Length; i++)
        {
            if (s[i] == '(')
            {
                depth++;
            }
            else
            {
                depth--;
                if (s[i - 1] == '(') score += 1 << depth; // a core "()" nested `depth` levels deep is worth 2^depth
            }
        }
        return score;
    }
}
