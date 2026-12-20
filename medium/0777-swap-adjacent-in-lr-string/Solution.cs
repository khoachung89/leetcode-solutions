public class Solution
{
    public bool CanTransform(string start, string result)
    {
        int n = start.Length;
        if (result.Length != n) return false;
        int i = 0, j = 0;
        while (true)
        {
            // Skip the X's: only the order and positions of L and R matter.
            while (i < n && start[i] == 'X') i++;
            while (j < n && result[j] == 'X') j++;
            if (i == n || j == n) return i == n && j == n;
            if (start[i] != result[j]) return false; // L and R can never pass each other
            if (start[i] == 'L' && i < j) return false; // L only moves left
            if (start[i] == 'R' && i > j) return false; // R only moves right
            i++;
            j++;
        }
    }
}
