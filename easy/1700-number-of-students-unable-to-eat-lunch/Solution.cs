public class Solution
{
    public int CountStudents(int[] students, int[] sandwiches)
    {
        // The queue order does not matter: only how many students want each kind.
        var count = new int[2];
        foreach (int s in students) count[s]++;
        for (int i = 0; i < sandwiches.Length; i++)
        {
            int kind = sandwiches[i];
            if (count[kind] == 0) return sandwiches.Length - i; // nobody left wants it
            count[kind]--;
        }
        return 0;
    }
}
