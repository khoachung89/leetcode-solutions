public class Solution
{
    public int CountTestedDevices(int[] batteryPercentages)
    {
        int tested = 0; // every tested device lowered all later ones by 1
        foreach (int p in batteryPercentages)
            if (p - tested > 0) tested++;
        return tested;
    }
}
