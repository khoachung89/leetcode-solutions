public class Solution
{
    public int BalancedStringSplit(string s)
    {
        int balance = 0; // count of 'R' minus count of 'L' in the current piece
        int pieces = 0;
        foreach (char ch in s)
        {
            balance += ch == 'R' ? 1 : -1;
            if (balance == 0) pieces++;
        }
        return pieces;
    }
}
