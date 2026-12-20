public class Solution
{
    public int MinBitFlips(int start, int goal)
    {
        int diff = start ^ goal; // 1 exactly where the two numbers disagree
        int count = 0;
        while (diff != 0)
        {
            diff &= diff - 1; // clear the lowest set bit
            count++;
        }
        return count;
    }
}
