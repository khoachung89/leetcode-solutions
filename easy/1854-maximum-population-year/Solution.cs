public class Solution
{
    public int MaximumPopulation(int[][] logs)
    {
        // delta[y - 1950]: +1 when someone is born, -1 in the year they die.
        var delta = new int[101];
        foreach (var log in logs)
        {
            delta[log[0] - 1950]++;
            delta[log[1] - 1950]--;
        }
        int best = 0, alive = 0, year = 1950;
        for (int i = 0; i < 101; i++)
        {
            alive += delta[i];
            if (alive > best) // strict: keeps the earliest year on ties
            {
                best = alive;
                year = 1950 + i;
            }
        }
        return year;
    }
}
