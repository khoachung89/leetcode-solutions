public class Solution
{
    public bool IsBalanced(string num)
    {
        int diff = 0;
        for (int i = 0; i < num.Length; i++)
        {
            int d = num[i] - '0';
            diff += i % 2 == 0 ? d : -d;
        }
        return diff == 0;
    }
}
