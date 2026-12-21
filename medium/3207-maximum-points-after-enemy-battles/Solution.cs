public class Solution
{
    public long MaximumPoints(int[] enemyEnergies, int currentEnergy)
    {
        long low = long.MaxValue, total = 0;
        foreach (int e in enemyEnergies)
        {
            low = Math.Min(low, e);
            total += e;
        }
        if (currentEnergy < low) return 0; // cannot win even one fight, so no points and no absorbing
        // Absorb every enemy except the weakest, then spend everything fighting the weakest.
        return (currentEnergy + total - low) / low;
    }
}
