public class Solution
{
    public int HeightChecker(int[] heights)
    {
        // Counting sort: heights are small (1..100), so count each height,
        // then walk the sorted order and compare it with the line as it is.
        var count = new int[101];
        foreach (int h in heights) count[h]++;
        int mismatches = 0;
        int expected = 0;
        foreach (int h in heights)
        {
            while (count[expected] == 0) expected++;
            if (h != expected) mismatches++;
            count[expected]--;
        }
        return mismatches;
    }
}
