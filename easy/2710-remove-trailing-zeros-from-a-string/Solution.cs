public class Solution
{
    public string RemoveTrailingZeros(string num)
    {
        int end = num.Length;
        while (end > 0 && num[end - 1] == '0') end--;
        return num.Substring(0, end);
    }
}
