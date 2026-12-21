public class Solution
{
    public int CountValidPrefixes(string s)
    {
        // A binary string can be rearranged to alternate exactly when its counts of
        // '0' and '1' differ by at most 1.
        int balance = 0; // zeros minus ones
        int count = 0;
        foreach (char ch in s)
        {
            balance += ch == '0' ? 1 : -1;
            if (Math.Abs(balance) <= 1) count++;
        }
        return count;
    }
}
