public class Solution
{
    public int GetLucky(string s, int k)
    {
        // first transform: add the digits of each letter's position directly
        int total = 0;
        foreach (char ch in s)
        {
            int v = ch - 'a' + 1;
            total += v / 10 + v % 10;
        }
        for (int t = 1; t < k; t++)
        {
            int next = 0;
            while (total > 0) { next += total % 10; total /= 10; }
            total = next;
        }
        return total;
    }
}
