public class Solution
{
    public double[] GetCollisionTimes(int[][] cars)
    {
        int n = cars.Length;
        var answer = new double[n];
        Array.Fill(answer, -1.0);
        var stack = new Stack<int>(); // indexes of cars ahead that could still be the first one we hit
        for (int i = n - 1; i >= 0; i--)
        {
            int pos = cars[i][0], speed = cars[i][1];
            while (stack.Count > 0)
            {
                int j = stack.Peek();
                int pj = cars[j][0], sj = cars[j][1];
                if (speed <= sj)
                {
                    // never catches car j, and anything j merges into is no faster than j
                    stack.Pop();
                    continue;
                }
                double t = (double)(pj - pos) / (speed - sj);
                if (answer[j] != -1 && t > answer[j])
                {
                    // car j has merged into a slower fleet before we reach it
                    stack.Pop();
                    continue;
                }
                answer[i] = t;
                break;
            }
            stack.Push(i);
        }
        return answer;
    }
}
