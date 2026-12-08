import type { NoteTopic } from "../../types";

export const arrays: NoteTopic = {
  id:    "arrays",
  label: "arrays",
  entries: [
    {
      id:    "arrayguide",
      title: "array guide",
      tags:  ["Arrays", "Basics"],
      sections: [
        {
          type:    "text",
          label:   "Creating an array",
          content: `An **array** holds a fixed number of values of the same type under one name. Each value is an **element**, and each element has an **index**, its position in the array. Like a String, the first index is **0**, not 1.

There are two ways to create an array. With **new**, you give the size, and every element starts at a default value:
[[code]]int[] counts = new int[5];          // {0, 0, 0, 0, 0}
double[] prices = new double[3];    // {0.0, 0.0, 0.0}
boolean[] seen = new boolean[4];    // {false, false, false, false}
String[] names = new String[2];     // {null, null}[[/code]]
With an **initializer list**, you give the values in braces, and Java counts them to get the size:
[[code]]int[] nums = {4, 8, 15, 16, 23, 42};   // 6 elements[[/code]]
The size can come from a variable, such as a number the user typed. Once the array is created, its size never changes:
[[code]]int n = sc.nextInt();
int[] values = new int[n];[[/code]]
A list in braces only works on the line that declares the array. To give an existing array variable a new list of values, write **new int[]** in front of the braces:
[[code]]nums = {1, 2, 3};             // does not compile
nums = new int[] {1, 2, 3};   // works[[/code]]`,
        },
        {
          type:    "text",
          label:   "Indexes and length",
          content: `Here are the indexes of nums:
[[table]]
Index | 0 | 1 | 2 | 3 | 4 | 5
Value | 4 | 8 | 15 | 16 | 23 | 42
[[/table]]
**nums.length** is the number of elements, 6, and the last index is always one less, **5**. An array's length has **no parentheses**, but a String's length() does. Mixing them up is a compile error:
[[code]]int size = nums.length;              // 6
int last = nums[nums.length - 1];    // 42
String s = "hello";
int len = s.length();                // 5, a String needs the parentheses[[/code]]
Put an index in square brackets to read or change one element. An element works like any other variable:
[[code]]int[] scores = new int[3];   // {0, 0, 0}
scores[0] = 90;              // {90, 0, 0}
scores[1] = 75;              // {90, 75, 0}
scores[2] = scores[0] + 5;   // {90, 75, 95}
scores[1]++;                 // {90, 76, 95}[[/code]]
An index below 0, or equal to the length or more, throws an **ArrayIndexOutOfBoundsException**. nums[6] does not exist, even though nums.length is 6. The compiler does not catch this. The program compiles and then crashes when it reaches that line:
[[text]]Exception in thread "main" java.lang.ArrayIndexOutOfBoundsException: Index 6 out of bounds for length 6[[/text]]`,
        },
        {
          type:    "text",
          label:   "Looping and printing",
          content: `Most array code is a for loop that visits every index from 0 to length - 1:
[[code]]for (int i = 0; i < nums.length; i++) {
    System.out.println("nums[" + i + "] = " + nums[i]);
}[[/code]]
[[text]]nums[0] = 4
nums[1] = 8
nums[2] = 15
nums[3] = 16
nums[4] = 23
nums[5] = 42[[/text]]
The condition is **i < nums.length**, not i <= nums.length. With <=, the loop runs one extra time, asks for nums[6], and throws an ArrayIndexOutOfBoundsException after printing the last real element.

Printing the array variable itself does not print the elements:
[[code]]System.out.println(nums);[[/code]]
[[text]][I@4aa298b7[[/text]]
That is the type, [I for an array of int, then a code that identifies this array. The part after the @ changes from run to run. To see the values, print them one at a time in a loop like the one above.`,
        },
      ],
    },
    {
      id:    "arraypatterns",
      title: "array patterns",
      tags:  ["Arrays", "Loops"],
      sections: [
        {
          type:    "text",
          label:   "Sum and average",
          content: `Add every element to a running total, then divide by the length:
[[code]]int[] scores = {90, 75, 88, 61};
int sum = 0;
for (int i = 0; i < scores.length; i++) {
    sum += scores[i];
}
double avg = (double) sum / scores.length;   // 314 / 4 = 78.5[[/code]]
Cast to double **before** dividing. sum and scores.length are both ints, so without the cast, Java does integer division: 314 / 4 is 78, and avg is 78.0 instead of 78.5.`,
        },
        {
          type:    "text",
          label:   "Largest and smallest",
          content: `Assume the first element is the largest, then check the rest and replace your guess whenever you find something bigger. Keep the index too if the question asks *where* the largest value is:
[[code]]int[] temps = {58, 71, 64, 71, 49};
int max = temps[0];
int maxIndex = 0;
for (int i = 1; i < temps.length; i++) {
    if (temps[i] > max) {
        max = temps[i];
        maxIndex = i;
    }
}
// max is 71, maxIndex is 1[[/code]]
Start max at **temps[0]**, not at 0. If every value were negative, a max that starts at 0 would never be replaced, and the answer would be 0, which is not even in the array.

The test is **>**, so a tie does not replace the guess, and maxIndex is the first 71, at index 1. With >=, it would be the last 71, at index 3.

For the smallest value, flip the comparison to **<**. For this array, the smallest is 49.`,
        },
        {
          type:    "text",
          label:   "Counting",
          content: `To count the elements that pass a test, add 1 to a counter inside an if. This counts the even numbers that are 30 or more:
[[code]]int[] nums = {12, 7, 30, 33, 18, 40};
int count = 0;
for (int i = 0; i < nums.length; i++) {
    if (nums[i] % 2 == 0 && nums[i] >= 30) {
        count++;
    }
}
// count is 2: 30 and 40[[/code]]`,
        },
        {
          type:    "text",
          label:   "Counting with an array",
          content: `When the values are small whole numbers, one array can count every value at once. This is sometimes called a **histogram**. Make the array one bigger than the largest value, so each value has its own index, and add 1 at that index every time the value shows up:
[[code]]int[] rolls = {3, 1, 6, 3, 2, 6, 3};   // dice rolls from 1 to 6
int[] counts = new int[7];              // indexes 0 to 6, index 0 is never used
for (int i = 0; i < rolls.length; i++) {
    counts[rolls[i]]++;
}[[/code]]
**counts[rolls[i]]++** reads the roll and uses it as the index. When rolls[i] is 3, it adds 1 to counts[3]. Afterwards, each index holds how many times that number was rolled:
[[table]]
Index | 0 | 1 | 2 | 3 | 4 | 5 | 6
counts | 0 | 1 | 1 | 3 | 0 | 0 | 2
[[/table]]
A 0 means that number never came up. Exams use this pattern to tally dice sums and to find which numbers were never entered.`,
        },
        {
          type:    "text",
          label:   "Reversing and swapping",
          content: `To reverse an array into a new one, index i of the new array gets the element at the same distance from the back, index **length - 1 - i**:
[[code]]int[] a = {1, 2, 3, 4, 5};
int[] b = new int[a.length];
for (int i = 0; i < a.length; i++) {
    b[i] = a[a.length - 1 - i];
}
// b is {5, 4, 3, 2, 1}[[/code]]
To swap two elements, you need a third variable to hold one of them. Otherwise the first assignment wipes it out:
[[code]]int temp = a[0];
a[0] = a[4];
a[4] = temp;
// a is {5, 2, 3, 4, 1}[[/code]]
Bubble sort and selection sort are built from this swap.`,
        },
      ],
    },
    {
      id:    "arraysandmethods",
      title: "arrays and methods",
      tags:  ["Arrays", "Methods"],
      sections: [
        {
          type:    "text",
          label:   "References",
          content: `An array variable does not hold the elements themselves. It holds a **reference**, the location of the array in memory. That changes what = and == do with arrays.

**= copies the reference, not the elements.** After b = a, there is still only one array, with two names. A change made through either name shows up in both:
[[code]]int[] a = {1, 2, 3};
int[] b = a;
b[0] = 99;
System.out.println(a[0]);   // 99[[/code]]
To get a separate copy, make a new array and copy each element in a loop:
[[code]]int[] c = new int[a.length];
for (int i = 0; i < a.length; i++) {
    c[i] = a[i];
}
c[0] = 5;                   // a is unchanged[[/code]]
**== compares references, not elements.** Two separate arrays holding the same values are not ==. To compare the values, check the lengths and then every index:
[[code]]int[] x = {1, 2, 3};
int[] y = {1, 2, 3};
System.out.println(x == y);   // false, two separate arrays

boolean same = x.length == y.length;
for (int i = 0; same && i < x.length; i++) {
    if (x[i] != y[i]) {
        same = false;
    }
}
// same is true[[/code]]
The loop stops at the first difference, and does not run at all when the lengths differ.`,
        },
        {
          type:    "text",
          label:   "Passing an array to a method",
          content: `Java passes every argument by value: the method gets a copy. For an int, the copy is the number, so the method cannot change the caller's variable. For an array, the copy is the **reference**, so the method works on the caller's array, and every change it makes to an element is still there after it returns:
[[code]]public static void addTen(int n) {
    n = n + 10;                 // changes only the copy
}

public static void addTenToAll(int[] arr) {
    for (int i = 0; i < arr.length; i++) {
        arr[i] = arr[i] + 10;   // changes the caller's array
    }
}[[/code]]
[[code]]int[] nums = {1, 2, 3};
addTen(nums[0]);
System.out.println(nums[0]);   // 1, addTen changed its own copy
addTenToAll(nums);
System.out.println(nums[0]);   // 11, nums is now {11, 12, 13}[[/code]]
Passing one element, like nums[0], passes a copy of that int, so it behaves like any other int.

There is one thing a method cannot do to the caller's array: make the caller's variable point to a different array. If the method assigns a new array to its parameter, only its own copy of the reference moves:
[[code]]public static void reset(int[] arr) {
    arr = new int[3];   // arr now points to a brand new array
    arr[0] = 50;        // changes the new array, not the caller's
}[[/code]]
After reset(nums), nums is still {11, 12, 13}.`,
        },
        {
          type:    "text",
          label:   "Returning an array",
          content: `A method can build a new array and return it. The return type ends in []:
[[code]]public static int[] doubled(int[] arr) {
    int[] result = new int[arr.length];
    for (int i = 0; i < arr.length; i++) {
        result[i] = arr[i] * 2;
    }
    return result;
}[[/code]]
The caller has to store what comes back. A call on a line by itself builds the new array and then throws it away:
[[code]]int[] nums = {1, 2, 3};
doubled(nums);                 // the result is thrown away, nums is still {1, 2, 3}
int[] twice = doubled(nums);   // twice is {2, 4, 6}[[/code]]
Exam tracing questions test exactly this. For every call, ask two questions: does the method change an element of the array it was given, and is the array it returns stored anywhere?`,
        },
      ],
    },
    {
      id:    "parallelarrays",
      title: "parallel arrays",
      tags:  ["Arrays", "File", "Sorting"],
      sections: [
        {
          type:    "text",
          label:   "Partially filled arrays",
          content: `When a program reads values from a file, it usually does not know how many there are. So it makes the array as big as it could ever need, and keeps a separate **count** of how many elements it has filled. Given this scores.txt:
[[text]]90 75
88 61[[/text]]
[[code]]final int MAX = 100;
int[] scores = new int[MAX];
int count = 0;

Scanner input = new Scanner(new File("scores.txt"));
while (input.hasNextInt() && count < MAX) {
    scores[count] = input.nextInt();
    count++;
}
input.close();[[/code]]
count does two jobs. While the loop runs, it is the next index to fill. When the loop ends, it is how many values were read, here 4. The **count < MAX** check stops the loop before it runs past the end of the array if the file is too long.

From then on, every loop goes up to **count**, not scores.length:
[[code]]int sum = 0;
for (int i = 0; i < count; i++) {
    sum += scores[i];
}
double avg = (double) sum / count;   // 314 / 4 = 78.5[[/code]]
The other 96 elements are still the default 0s. A loop up to scores.length would add those zeros in and divide by 100, giving an average of 3.14.

In exam programs, the method that reads the file usually returns count, and every method after it takes count as a parameter.`,
        },
        {
          type:    "text",
          label:   "Parallel arrays",
          content: `**Parallel arrays** are two or more arrays where the same index describes the same thing. Here, names[i] and scores[i] are the name and score of the same student:
[[table]]
Index | 0 | 1 | 2 | 3
names | Ana | Ben | Cal | Dee
scores | 88 | 95 | 73 | 81
[[/table]]
To find who scored highest, find the **index** of the largest score, then use that same index in names:
[[code]]int best = 0;
for (int i = 1; i < count; i++) {
    if (scores[i] > scores[best]) {
        best = i;
    }
}
System.out.println(names[best] + " scored " + scores[best]);[[/code]]
[[text]]Ben scored 95[[/text]]
Keeping the index, not just the largest score, is what lets you look up the matching name.`,
        },
        {
          type:    "text",
          label:   "Sorting parallel arrays",
          content: `When you sort one of the arrays, every swap has to happen in **both** arrays, or the names stop matching their scores. This is bubble sort on scores, from highest to lowest, moving the names along with them:
[[code]]for (int i = 0; i < count - 1; i++) {
    for (int j = 0; j < count - 1 - i; j++) {
        if (scores[j] < scores[j + 1]) {
            int tempScore = scores[j];
            scores[j] = scores[j + 1];
            scores[j + 1] = tempScore;

            String tempName = names[j];
            names[j] = names[j + 1];
            names[j + 1] = tempName;
        }
    }
}[[/code]]
The comparison only looks at scores, but the swap moves both. Each temp variable has the same type as its array: an int for scores and a String for names. After the sort:
[[table]]
Index | 0 | 1 | 2 | 3
names | Ben | Ana | Dee | Cal
scores | 95 | 88 | 81 | 73
[[/table]]
The loops use count, not the length of the arrays, so the unused elements at the end stay out of the sort. In a sort from lowest to highest, those leftover 0s would otherwise move to the front, ahead of the real scores.`,
        },
        {
          type:    "text",
          label:   "Putting it together",
          content: `The program below puts the pieces together, the way an exam program would. readData reads students.txt into the parallel arrays and returns the count, sortByScore sorts both arrays from highest to lowest, and average works out the class average. main prints a table with printf.

Given this students.txt:
[[text]]Ana 88
Ben 95
Cal 73
Dee 81[[/text]]
the program prints:
[[text]]Name       Score
Ben           95
Ana           88
Dee           81
Cal           73
Average: 84.25[[/text]]`,
        },
        {
          type:    "code",
          label:   "Complete program",
          content: `import java.io.File;
import java.io.IOException;
import java.util.Scanner;

public class ParallelArrays {
    public static void main(String[] args) throws IOException {
        // room for up to 100 students; count says how many were actually read
        final int MAX_STUDENTS = 100;
        String[] names = new String[MAX_STUDENTS];
        int[] scores = new int[MAX_STUDENTS];

        // fill both arrays from the file and keep the number of students read
        int count = readData(names, scores);

        // sort both arrays together, highest score first
        sortByScore(names, scores, count);

        // print one row per student, then the class average
        System.out.printf("%-10s%6s%n", "Name", "Score");
        for (int i = 0; i < count; i++) {
            System.out.printf("%-10s%6d%n", names[i], scores[i]);
        }
        System.out.printf("Average: %.2f%n", average(scores, count));
    }

    // reads a name and a score from each line of students.txt into the
    // parallel arrays, and returns the number of students read
    public static int readData(String[] names, int[] scores) throws IOException {
        Scanner input = new Scanner(new File("students.txt"));
        int count = 0;
        while (input.hasNext() && count < names.length) {
            names[count] = input.next();
            scores[count] = input.nextInt();
            count++;
        }
        input.close();
        return count;
    }

    // sorts the scores from highest to lowest with bubble sort, making every
    // swap in names too, so each name stays with its score
    public static void sortByScore(String[] names, int[] scores, int count) {
        for (int i = 0; i < count - 1; i++) {
            for (int j = 0; j < count - 1 - i; j++) {
                if (scores[j] < scores[j + 1]) {
                    int tempScore = scores[j];
                    scores[j] = scores[j + 1];
                    scores[j + 1] = tempScore;

                    String tempName = names[j];
                    names[j] = names[j + 1];
                    names[j + 1] = tempName;
                }
            }
        }
    }

    // returns the average of the first count scores
    public static double average(int[] scores, int count) {
        int sum = 0;
        for (int i = 0; i < count; i++) {
            sum += scores[i];
        }
        return (double) sum / count;
    }
}`,
        },
      ],
    },
  ],
};
