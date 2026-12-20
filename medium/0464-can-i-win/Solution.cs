public class Solution
{
    private int m;
    private byte[] memo = Array.Empty<byte>(); // 0 unknown, 1 the player to move wins, 2 loses

    public bool CanIWin(int maxChoosableInteger, int desiredTotal)
    {
        m = maxChoosableInteger;
        if (desiredTotal <= 0) return true;
        if (m * (m + 1) / 2 < desiredTotal) return false; // all numbers together never reach the total
        memo = new byte[1 << m];
        return Wins(0, desiredTotal);
    }

    private bool Wins(int mask, int remaining)
    {
        if (memo[mask] != 0) return memo[mask] == 1;
        bool result = false;
        for (int i = 0; i < m; i++)
        {
            int bit = 1 << i;
            if ((mask & bit) != 0) continue;
            if (i + 1 >= remaining || !Wins(mask | bit, remaining - i - 1))
            {
                result = true;
                break;
            }
        }
        memo[mask] = result ? (byte)1 : (byte)2;
        return result;
    }
}
