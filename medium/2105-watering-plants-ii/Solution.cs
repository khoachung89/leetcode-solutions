public class Solution
{
    public int MinimumRefill(int[] plants, int capacityA, int capacityB)
    {
        int i = 0, j = plants.Length - 1;
        int a = capacityA, b = capacityB; // water left in each can
        int refills = 0;
        while (i < j)
        {
            if (a < plants[i]) { refills++; a = capacityA; }
            a -= plants[i];
            if (b < plants[j]) { refills++; b = capacityB; }
            b -= plants[j];
            i++;
            j--;
        }
        if (i == j && Math.Max(a, b) < plants[i]) refills++; // the fuller can still falls short
        return refills;
    }
}
