public class Solution
{
    public bool CanFormArray(int[] arr, int[][] pieces)
    {
        var byFirst = new Dictionary<int, int[]>(); // values are distinct
        foreach (var p in pieces) byFirst[p[0]] = p;
        int i = 0;
        while (i < arr.Length)
        {
            if (!byFirst.TryGetValue(arr[i], out var piece)) return false;
            foreach (int v in piece)
            {
                if (i >= arr.Length || arr[i] != v) return false;
                i++;
            }
        }
        return true;
    }
}
