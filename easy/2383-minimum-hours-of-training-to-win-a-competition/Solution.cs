public class Solution
{
    public int MinNumberOfHours(int initialEnergy, int initialExperience, int[] energy, int[] experience)
    {
        // Energy only goes down, so we just need strictly more than the total drain.
        int hours = Math.Max(0, energy.Sum() + 1 - initialEnergy);
        // Experience grows after each win, so check each opponent in order.
        int exp = initialExperience;
        foreach (int e in experience)
        {
            if (exp <= e)
            {
                hours += e + 1 - exp;
                exp = e + 1;
            }
            exp += e;
        }
        return hours;
    }
}
