public class Solution
{
    public int[] ScoreValidator(string[] events)
    {
        int score = 0, counter = 0;
        foreach (var e in events)
        {
            if (e == "W")
            {
                counter++;
                if (counter == 10) break;
            }
            else if (e == "WD" || e == "NB")
            {
                score += 1;
            }
            else
            {
                score += int.Parse(e);
            }
        }
        return new[] { score, counter };
    }
}
