/**
 * The Rand7() API is already defined in the parent class SolBase (tools/cs/Structures.cs):
 * public int Rand7();  // a uniform random integer in 1..7
 */
public class Solution : SolBase
{
    public int Rand10()
    {
        while (true)
        {
            // Two rolls index a 7 x 7 table: 1..49, all equally likely.
            int a = (Rand7() - 1) * 7 + Rand7();
            if (a <= 40) return 1 + (a - 1) % 10; // keep the 40 values that split evenly into 10 groups of 4
            // Rejected 41..49 is itself uniform over 9 values: reuse it with one more roll (1..63).
            a = (a - 41) * 7 + Rand7();
            if (a <= 60) return 1 + (a - 1) % 10;
            // Rejected 61..63 is uniform over 3 values: one more roll gives 1..21.
            a = (a - 61) * 7 + Rand7();
            if (a <= 20) return 1 + (a - 1) % 10;
            // Only 21 is left over: start again.
        }
    }
}
