public class Solution
{
    public int FindLatestStep(int[] arr, int m)
    {
        int n = arr.Length;
        if (m == n) return n; // the last step makes one group of size n
        // length[i] is the size of the group that ends or starts at i;
        // only the two end cells of a group are kept up to date.
        var length = new int[n + 2];
        int groupsOfM = 0, latest = -1;
        for (int i = 0; i < n; i++)
        {
            int pos = arr[i];
            int left = length[pos - 1], right = length[pos + 1];
            int size = left + right + 1;
            length[pos - left] = size;
            length[pos + right] = size;
            if (left == m) groupsOfM--;
            if (right == m) groupsOfM--;
            if (size == m) groupsOfM++;
            if (groupsOfM > 0) latest = i + 1;
        }
        return latest;
    }
}
