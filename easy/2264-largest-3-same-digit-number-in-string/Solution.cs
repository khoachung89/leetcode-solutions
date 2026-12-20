public class Solution
{
    public string LargestGoodInteger(string num)
    {
        int bestDigit = -1;
        for (int i = 0; i + 2 < num.Length; i++)
        {
            if (num[i] == num[i + 1] && num[i] == num[i + 2])
                bestDigit = Math.Max(bestDigit, num[i] - '0');
        }
        return bestDigit < 0 ? "" : new string((char)('0' + bestDigit), 3);
    }
}
