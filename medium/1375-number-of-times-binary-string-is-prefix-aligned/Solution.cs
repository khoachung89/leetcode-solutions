public class Solution
{
    public int NumTimesAllBlue(int[] flips)
    {
        // After step i the prefix is aligned exactly when the largest flipped
        // position equals the number of flips so far (i + 1).
        int count = 0, highest = 0;
        for (int i = 0; i < flips.Length; i++)
        {
            highest = Math.Max(highest, flips[i]);
            if (highest == i + 1) count++;
        }
        return count;
    }
}
