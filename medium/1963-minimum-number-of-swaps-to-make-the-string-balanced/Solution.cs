public class Solution
{
    public int MinSwaps(string s)
    {
        // count the ']' that find no '[' to their left; each swap fixes two of them
        int open = 0, unmatched = 0;
        foreach (char c in s)
        {
            if (c == '[') open++;
            else if (open > 0) open--;
            else unmatched++;
        }
        return (unmatched + 1) / 2;
    }
}
