public class Solution
{
    public int PartitionString(string s)
    {
        int parts = 1, seen = 0; // seen: bitmask of letters in the current piece
        foreach (char ch in s)
        {
            int bit = 1 << (ch - 'a');
            if ((seen & bit) != 0)
            {
                parts++;
                seen = 0;
            }
            seen |= bit;
        }
        return parts;
    }
}
