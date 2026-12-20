public class Solution
{
    public int MinFlipsMonoIncr(string s)
    {
        int ones = 0;  // '1's seen so far
        int flips = 0; // min flips to make the prefix seen so far monotone
        foreach (char ch in s)
        {
            if (ch == '1') ones++;
            else flips = Math.Min(flips + 1, ones);
        }
        return flips;
    }
}
