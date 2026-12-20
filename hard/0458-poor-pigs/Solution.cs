public class Solution
{
    public int PoorPigs(int buckets, int minutesToDie, int minutesToTest)
    {
        // A pig can show T + 1 outcomes: it dies after round 1, 2, ..., T, or it survives.
        int states = minutesToTest / minutesToDie + 1;
        int pigs = 0;
        long capacity = 1; // states ** pigs buckets can be told apart
        while (capacity < buckets)
        {
            capacity *= states;
            pigs++;
        }
        return pigs;
    }
}
