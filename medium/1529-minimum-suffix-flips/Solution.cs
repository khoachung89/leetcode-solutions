public class Solution
{
    public int MinFlips(string target)
    {
        int flips = 0;
        char current = '0'; // what the suffix from here currently holds after the flips so far
        foreach (char c in target)
        {
            if (c != current)
            {
                flips++;
                current = c;
            }
        }
        return flips;
    }
}
