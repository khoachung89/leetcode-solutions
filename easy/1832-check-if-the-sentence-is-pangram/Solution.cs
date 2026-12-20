public class Solution
{
    public bool CheckIfPangram(string sentence)
    {
        int seen = 0;
        foreach (char ch in sentence) seen |= 1 << (ch - 'a'); // one bit per letter
        return seen == (1 << 26) - 1;
    }
}
