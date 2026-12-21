public class Solution
{
    public long MaxEnergyBoost(int[] energyDrinkA, int[] energyDrinkB)
    {
        // a, b = best total up to hour i when hour i drinks A / B
        // a2, b2 = the same values one hour earlier (0 before the start)
        long a2 = 0, b2 = 0, a = 0, b = 0;
        for (int i = 0; i < energyDrinkA.Length; i++)
        {
            // stay on the same drink, or switch: the previous hour is lost (cleansing)
            long na = Math.Max(a, b2) + energyDrinkA[i];
            long nb = Math.Max(b, a2) + energyDrinkB[i];
            a2 = a; b2 = b;
            a = na; b = nb;
        }
        return Math.Max(a, b);
    }
}
