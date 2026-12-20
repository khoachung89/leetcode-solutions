public class Solution
{
    public bool AreNumbersAscending(string s)
    {
        int prev = -1;
        foreach (string token in s.Split(' '))
        {
            if (char.IsDigit(token[0]))
            {
                int value = int.Parse(token);
                if (value <= prev) return false;
                prev = value;
            }
        }
        return true;
    }
}
