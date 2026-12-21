public class Solution
{
    public string GetSmallestString(string s)
    {
        var chars = s.ToCharArray();
        for (int i = 0; i + 1 < chars.Length; i++)
        {
            char a = chars[i], b = chars[i + 1];
            // the earliest improvable position wins: same parity and a larger digit before a smaller one
            if ((a - b) % 2 == 0 && a > b)
            {
                chars[i] = b;
                chars[i + 1] = a;
                break;
            }
        }
        return new string(chars);
    }
}
