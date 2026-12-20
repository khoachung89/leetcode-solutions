/**
 * Definition for singly-linked list (provided by tools/cs/Structures.cs):
 * public class ListNode { public int val; public ListNode next; }
 */
public class Solution
{
    public int[][] SpiralMatrix(int m, int n, ListNode head)
    {
        var grid = new int[m][];
        for (int i = 0; i < m; i++) { grid[i] = new int[n]; Array.Fill(grid[i], -1); }
        int[] dr = { 0, 1, 0, -1 }, dc = { 1, 0, -1, 0 }; // right, down, left, up
        int r = 0, c = 0, d = 0;
        for (var node = head; node != null; node = node.next)
        {
            grid[r][c] = node.val;
            int nr = r + dr[d], nc = c + dc[d];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || grid[nr][nc] != -1)
            {
                d = (d + 1) % 4; // wall or filled cell ahead: turn clockwise
                nr = r + dr[d];
                nc = c + dc[d];
            }
            r = nr;
            c = nc;
        }
        return grid;
    }
}
