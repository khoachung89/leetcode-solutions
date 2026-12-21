public class Solution
{
    public IList<int> StableMountains(int[] height, int threshold)
    {
        // mountain i is stable when the one just before it is above the threshold
        var result = new List<int>();
        for (int i = 1; i < height.Length; i++)
        {
            if (height[i - 1] > threshold) result.Add(i);
        }
        return result;
    }
}
