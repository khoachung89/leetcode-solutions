public class Solution
{
    public int Compress(char[] chars)
    {
        int write = 0; // next position to write the compressed form
        int read = 0;
        int n = chars.Length;
        while (read < n)
        {
            char ch = chars[read];
            int start = read;
            while (read < n && chars[read] == ch) read++;
            chars[write++] = ch;
            int run = read - start;
            if (run > 1)
            {
                foreach (char d in run.ToString()) chars[write++] = d; // the count never outruns the reader
            }
        }
        return write;
    }
}
