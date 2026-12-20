public class Solution
{
    public int CanCompleteCircuit(int[] gas, int[] cost)
    {
        long total = 0; // net fuel over the whole loop
        long tank = 0; // net fuel since the current candidate start
        int start = 0;
        for (int i = 0; i < gas.Length; i++)
        {
            int diff = gas[i] - cost[i];
            total += diff;
            tank += diff;
            if (tank < 0)
            {
                // no station in start..i can be the start: try i + 1
                start = i + 1;
                tank = 0;
            }
        }
        return total >= 0 ? start : -1;
    }
}
