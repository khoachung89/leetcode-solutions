public class Solution
{
    public string LargestOddNumber(string num)
    {
        // The longest prefix that ends in an odd digit is the answer.
        for (int i = num.Length - 1; i >= 0; i--)
        {
            if ((num[i] - '0') % 2 == 1) return num.Substring(0, i + 1);
        }
        return "";
    }
}
