public class Solution
{
    public int WateringPlants(int[] plants, int capacity)
    {
        int steps = 0, water = capacity;
        for (int i = 0; i < plants.Length; i++)
        {
            if (water < plants[i])
            {
                // Walk back from i - 1 to the river (i steps) and back to i - 1 (i steps).
                steps += 2 * i;
                water = capacity;
            }
            steps += 1; // the step from i - 1 to i
            water -= plants[i];
        }
        return steps;
    }
}
