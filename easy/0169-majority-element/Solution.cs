public class Solution
{
    public int MajorityElement(int[] nums)
    {
        // Boyer-Moore vote: pair off different values; the majority survives.
        int candidate = 0, count = 0;
        foreach (int x in nums)
        {
            if (count == 0) candidate = x;
            count += x == candidate ? 1 : -1;
        }
        return candidate;
    }
}
