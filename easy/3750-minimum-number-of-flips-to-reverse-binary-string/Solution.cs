public class Solution
{
    public int MinimumFlips(int n)
    {
        string s = Convert.ToString(n, 2);
        int L = s.Length;
        int flips = 0;
        // position i must end up equal to the original s[L-1-i]
        for (int i = 0; i < L; i++) if (s[i] != s[L - 1 - i]) flips++;
        return flips;
    }
}
