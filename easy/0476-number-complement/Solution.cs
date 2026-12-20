public class Solution
{
    public int FindComplement(int num)
    {
        int mask = 1;
        while (mask < num) mask = (mask << 1) | 1; // all ones, as wide as num
        return num ^ mask;
    }
}
