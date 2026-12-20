public class Solution
{
    public char RepeatedCharacter(string s)
    {
        int seen = 0; // bit i set once letter i has appeared
        foreach (char c in s)
        {
            int bit = 1 << (c - 'a');
            if ((seen & bit) != 0) return c;
            seen |= bit;
        }
        return ' '; // unreachable: some letter always repeats
    }
}
