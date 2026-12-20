public class Solution
{
    public bool CanChange(string start, string target)
    {
        int n = start.Length, i = 0, j = 0;
        while (true)
        {
            while (i < n && start[i] == '_') i++;
            while (j < n && target[j] == '_') j++;
            if (i == n || j == n) return i == n && j == n;
            if (start[i] != target[j]) return false;
            // L can only move left, R can only move right
            if (start[i] == 'L' && i < j) return false;
            if (start[i] == 'R' && i > j) return false;
            i++;
            j++;
        }
    }
}
