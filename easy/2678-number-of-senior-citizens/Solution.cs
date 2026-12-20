public class Solution
{
    public int CountSeniors(string[] details)
    {
        int count = 0;
        foreach (var d in details)
        {
            int age = (d[11] - '0') * 10 + (d[12] - '0');
            if (age > 60) count++;
        }
        return count;
    }
}
