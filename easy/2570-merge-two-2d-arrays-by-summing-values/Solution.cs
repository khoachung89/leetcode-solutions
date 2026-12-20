public class Solution
{
    public int[][] MergeArrays(int[][] nums1, int[][] nums2)
    {
        int i = 0, j = 0;
        var result = new List<int[]>();
        while (i < nums1.Length || j < nums2.Length)
        {
            if (j == nums2.Length || (i < nums1.Length && nums1[i][0] < nums2[j][0]))
            {
                result.Add(new[] { nums1[i][0], nums1[i][1] });
                i++;
            }
            else if (i == nums1.Length || nums2[j][0] < nums1[i][0])
            {
                result.Add(new[] { nums2[j][0], nums2[j][1] });
                j++;
            }
            else
            {
                result.Add(new[] { nums1[i][0], nums1[i][1] + nums2[j][1] });
                i++;
                j++;
            }
        }
        return result.ToArray();
    }
}
