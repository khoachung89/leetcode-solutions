public class Solution
{
    public long CalculateScore(string[] instructions, int[] values)
    {
        int n = instructions.Length;
        var seen = new bool[n];
        long score = 0;
        int i = 0;
        while (i >= 0 && i < n && !seen[i])
        {
            seen[i] = true;
            if (instructions[i] == "add")
            {
                score += values[i];
                i++;
            }
            else
            {
                i += values[i];
            }
        }
        return score;
    }
}
