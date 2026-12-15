import type { Exam } from "../../types";

export const spring2024: Exam = {
  id: "spring2024",
  label: "spring 2024",
  year: "2024",
  questions: [
    {
      id: "1",
      title: "question 1",
      topics: ["Arrays", "Booleans", "Methods", "Modulo"],
      prompt: `Write the Java code for a method named **createBoolean** that receives two **int** arrays of the same size as arguments and returns a newly created array of type **boolean**.

For each element in the two arrays that are received that have the same subscript, set the value of the boolean array to true if the value of the second array is a multiple of the value in the first array or, in other words, when you divide the second number by the first number the remainder is 0.

For example, if [3, 2, 15] and [10, 6, 9] were passed to createBoolean, it would return the array [false, true, false]. 10 is not a multiple of 3, 6 is a multiple of 2, 9 is not a multiple of 15.

Or, if [11, 5, 20, 3] and [22, 8, 60, 6] were passed, then [true, false, true, true] would be returned.`,
      explanation: `Like most array-building questions, we make a **third array** that lines up with the two we were given, then fill it one index at a time.

Create a new **boolean[]** with the same length as the first array, and loop through every index.

"Is the second number a multiple of the first?" is the same as "does the first number divide the second with nothing left over?" The **%** operator gives the remainder, so the test is **second[i] % first[i] == 0**. Watch the order: it is the *second* array divided by the *first*.
[[table]]
i | first[i] | second[i] | second[i] % first[i] | result[i]
0 | 3 | 10 | 1 | false
1 | 2 | 6 | 0 | true
2 | 15 | 9 | 9 | false
[[/table]]

The last row is the trap. 15 does not fit into 9 at all, so the remainder is the whole 9, and the answer is false.

The comparison **== 0** already gives true or false, so we store it directly. The if/else version does the same job:
[[code]]if (second[i] % first[i] == 0)
    result[i] = true;
else
    result[i] = false;[[/code]]

At the end, return the new array.`,
      solution: `public static boolean[] createBoolean(int[] first, int[] second) {
    // the new array lines up with the two arrays we were given
    boolean[] result = new boolean[first.length];

    for (int i = 0; i < first.length; i++) {
        // second[i] is a multiple of first[i] when the remainder is 0
        result[i] = second[i] % first[i] == 0;
    }

    // return the new array
    return result;
}`,
    },
    {
      id: "2",
      title: "question 2",
      topics: ["Guess the Output", "Loops", "Strings", "Tracing"],
      prompt: `Show the values printed at each of the **println** statements. Explain your work.
[[code]]//                    1         2         3
//          0123456789012345678901234567890123456789
String s = "Dept of Computer and Information Science";
int j = s.indexOf('o')+1;
System.out.println("j: "+ j);
while (j != -1){
    int k = s.indexOf('o',j+1);
    System.out.println("k: "+k);
    s = s+s.charAt(3)+s.charAt(s.length()-2);
    System.out.println("s: "+s);
    j = s.indexOf('o',(k+1));
    System.out.println("j: "+j);
}[[/code]]`,
      explanation: `The comment above the String numbers its characters for us. Every step only cares about where the **'o'** characters are, so find them first:
[[table]]
Index | 5 | 9 | 24 | 30
Char | o (in "of") | o (in "Computer") | o (in "Information") | o (in "Information")
[[/table]]

We also need two other characters. **charAt(3)** is 't', the end of "Dept". The String is 40 characters long, so on the first pass **s.length() - 2** is 38, which is the 'c' in "Science".

**Before the loop:** indexOf('o') is 5, and the + 1 makes **j = 6**.

**First pass:** indexOf('o', 7) searches from index 7, so it skips the 'o' at 5 and finds the one at **9**. Then s gets 't' and 'c' glued onto the end, giving "...Sciencetc". The new s is 42 characters long. Then indexOf('o', 10) skips past 9 and finds **24**.

**Second pass:** j is 24, so indexOf('o', 25) finds **30**. Now s.length() - 2 is 40, and index 40 is the 't' that was just added, so s gets 't' and 't': "...Sciencetctt". Then indexOf('o', 31) finds nothing, because the only letters added on the end are t and c. So **j = -1**.

j is -1, so the loop condition **j != -1** is false and the loop ends.

The trap is the second **charAt(s.length() - 2)**. s grew on the first pass, so the second-to-last character is no longer the 'c' in "Science". It is the 't' we added ourselves.`,
      solutionType: "text",
      solution: `[[text]]j: 6
k: 9
s: Dept of Computer and Information Sciencetc
j: 24
k: 30
s: Dept of Computer and Information Sciencetctt
j: -1[[/text]]`,
    },
    {
      id: "3",
      title: "question 3",
      topics: ["Arrays", "Binary Search"],
      binarySearch: { nums: [9, 15, 23, 67, 78, 85, 111, 117, 135, 225, 829, 917, 1000], target: 900 },
      prompt: `Given the array of numbers below, show all the steps as you perform a binary search, looking for the key of **900**:
[[code]]int[] nums = {9, 15, 23, 67, 78, 85, 111, 117, 135, 225, 829, 917, 1000};[[/code]]

Enter into the table the low, mid and high values as the binary search progresses. Do NOT write any code. You may use either the subscript (index) values or the actual number stored at the subscript. Not all rows of the table may be needed.`,
      explanation: `The array has 13 values, so the indices go from **0 to 12**. Binary search always checks the **middle** of the current range.

Start with **low = 0** and **high = 12**. (0 + 12) / 2 is 6. nums[6] is 111, smaller than 900, so move right: **low = mid + 1 = 7**.

(7 + 12) / 2 is 9, since integer division drops the .5. nums[9] is 225, still smaller: **low = 10**.

(10 + 12) / 2 is 11. nums[11] is 917, *bigger* than 900, so move left: **high = mid - 1 = 10**.

(10 + 10) / 2 is 10. nums[10] is 829, smaller than 900: **low = 11**.

Now **low = 11** and **high = 10**. The condition **low <= high** is false, so the search stops. 900 would sit between 829 and 917, and nothing is there, so it is *not* in the array.`,
      solutionType: "text",
      solution: `[[table]]
Low | Mid | nums[mid] | High
0 | 6 | 111 | 12
7 | 9 | 225 | 12
10 | 11 | 917 | 12
10 | 10 | 829 | 10
11 | - | - | 10
[[/table]]

The search stops because low (11) is greater than high (10). 900 is not in the array.`,
    },
    {
      id: "4",
      title: "question 4",
      topics: ["Booleans", "Conditionals", "Methods"],
      prompt: `The table below shows the maximum number of days in a month.
[[table]]
Month | Leap year | Maximum number of days
1 | true or false | 31
2 | true | 29
2 | false | 28
3 | true or false | 31
4 | true or false | 30
5 | true or false | 31
6 | true or false | 30
7 | true or false | 31
8 | true or false | 31
9 | true or false | 30
10 | true or false | 31
11 | true or false | 30
12 | true or false | 31
[[/table]]

Write, in Java, a method **numberOfDays** which accepts an integer (month) and a boolean (isLeapYear) and returns an integer representing the maximum number of days in the month.

For example, if 3 and true are passed to numberOfDays, it will return 31. If 3 and false are passed, the method will return 31. If 2 and true are passed, it will return 29. If 2 and false are passed, it will return 28.`,
      explanation: `Instead of writing twelve branches, look for **groups** in the table:
[[table]]
Months | Days | Condition in the code
2 (February) | 29 in a leap year, 28 otherwise | month == 2
4, 6, 9, 11 | 30 | month == 4 or 6 or 9 or 11
1, 3, 5, 7, 8, 10, 12 | 31 | the final else
[[/table]]

**February** is the only month where the leap year matters, so it is the only place the code looks at **isLeapYear**. isLeapYear is already a boolean, so it goes straight into the if. There is no need to write **isLeapYear == true**.

**April, June, September, and November** are checked all at once, joined with **||**.

**Every other month** has 31 days, so it falls to the final else.

This is the same method as option 2 of question 4 on the Spring 2023 final.`,
      solution: `public static int numberOfDays(int month, boolean isLeapYear) {
    if (month == 2) {
        // February is the only month that depends on the leap year
        if (isLeapYear) {
            return 29;
        } else {
            return 28;
        }
    } else if (month == 4 || month == 6 || month == 9 || month == 11) {
        // April, June, September, and November
        return 30;
    } else {
        // every other month
        return 31;
    }
}`,
    },
    {
      id: "5",
      title: "question 5",
      topics: ["Equations", "Math Methods"],
      prompt: `Convert the following mathematical expression into Java code (not a complete program).`,
      mathLatex: `w = \\sqrt{\\dfrac{x - \\dfrac{x}{z}}{\\dfrac{(x-y)^2}{z} - 1}}`,
      explanation: `Build the top and the bottom of the big fraction separately, then divide them and take the square root.
[[table]]
Step | Math | Java
1 | top: x minus x over z | (x - x / z)
2 | (x − y)² | Math.pow(x - y, 2)
3 | step 2 over z | Math.pow(x - y, 2) / z
4 | bottom: step 3 minus 1 | (Math.pow(x - y, 2) / z - 1)
5 | top / bottom | (x - x / z) / (Math.pow(x - y, 2) / z - 1)
6 | √ of step 5 | Math.sqrt(…)
[[/table]]

Inside the top, **x - x / z** needs no extra parentheses. Division happens before subtraction, so Java already does x / z first, which is what the math says.

The top and the bottom each need their **own parentheses** before dividing. Without them, Java would divide only the last x / z by the first piece of the bottom.

**(x − y)²** can also be written by multiplying it by itself. Both are correct:
[[code]]double w = Math.sqrt((x - x / z) / ((x - y) * (x - y) / z - 1));[[/code]]

The published answer key divides **(x - y)²** by **2** instead of by **z**. The formula has z there, so use z.`,
      solution: `// the whole fraction sits under the square root
double w = Math.sqrt((x - x / z) / (Math.pow(x - y, 2) / z - 1));`,
    },
    {
      id: "6",
      title: "question 6",
      topics: ["Binary Numbers", "Hexadecimal", "Number Systems"],
      prompt: `Perform the following conversions:

a. 10101001 (base 2) to base 10

b. FD (base 16) to base 10

c. 10011011 (base 2) to base 16

d. 5A (base 16) to base 2

e. 929 (base 10) to base 2

f. Perform the following addition of two binary (base 2) numbers. Your answer should be a number in binary.
[[text]]101 + 100 = ?[[/text]]`,
      explanation: `Every place in a number is worth a power of its base. In base 10, 512 is 5×10² + 1×10¹ + 2×10⁰. Base 2 and base 16 work the same way, just with powers of 2 and 16.

For **a**, label the places 2⁷ down to 2⁰ and add up the places that hold a 1. This is the same number as part a of the Spring 2023 final.

For **b**, F is 15 and D is 13. Multiply each digit by its power of 16.

For **c**, one hex digit is exactly four binary digits. Split the number into groups of four starting from the right and convert each group.

For **d**, go the other way: write each hex digit as four binary digits. The 5 becomes 0101, and the leading 0 can be dropped.

For **e**, start at the biggest power of 2 that fits. 1024 is bigger than 929, so start at 512. Each place where the power fits gets a 1, and that power is taken away from what is left. Each place where it does not fit gets a 0.

For **f**, add column by column from the right, just like base 10 addition. In the left column, 1 + 1 is 2, which is **10** in binary: write 0 and carry the 1.`,
      solutionType: "text",
      solution: `**a. 169**
[[table]]
Place | 2⁷ | 2⁶ | 2⁵ | 2⁴ | 2³ | 2² | 2¹ | 2⁰
Value | 128 | 64 | 32 | 16 | 8 | 4 | 2 | 1
Digit | 1 | 0 | 1 | 0 | 1 | 0 | 0 | 1
[[/table]]
128 + 32 + 8 + 1 = **169**

**b. 253**

F×16¹ + D×16⁰ = 15×16 + 13 = 240 + 13 = **253**

**c. 9B**
[[table]]
Binary group | 1001 | 1011
Hex digit | 9 | B
[[/table]]
1001 is 9, and 1011 is 11, which is B.

**d. 1011010**
[[table]]
Hex digit | 5 | A
Binary group | 0101 | 1010
[[/table]]
5 = 0101, and A is 10 = 1010. Together that is 01011010. Drop the leading 0: **1011010**.

**e. 1110100001**
[[table]]
Place | Left | Fits? | Digit | Left after
512 | 929 | yes | 1 | 417
256 | 417 | yes | 1 | 161
128 | 161 | yes | 1 | 33
64 | 33 | no | 0 | 33
32 | 33 | yes | 1 | 1
16 | 1 | no | 0 | 1
8 | 1 | no | 0 | 1
4 | 1 | no | 0 | 1
2 | 1 | no | 0 | 1
1 | 1 | yes | 1 | 0
[[/table]]
Reading the digits from top to bottom gives **1110100001**.

Check: 512 + 256 + 128 + 32 + 1 = 929.

**f. 1001**
[[text]]   1      carries
    101
  + 100
  -----
   1001[[/text]]
Check in base 10: 5 + 4 = 9, and 9 is 1001 in binary.`,
    },
    {
      id: "7",
      title: "question 7",
      topics: ["Arrays", "Guess the Output", "Methods", "Pass by Value", "Tracing"],
      prompt: `What is printed by each **println** statement? Explain your answer!
[[code]]public class Main
{
    public static void main(String[] args) {
        int[] a = {10,30};
        int[] b = swap1(a);
        System.out.println("a: "+a[0]+" "+a[1]);

        int[] c= {15,25};
        swap2(c);
        System.out.println("c: "+c[0]+" "+c[1]);

        int[]d = {11,33};
        swap3(d[0], d[1]);
        System.out.println("d: "+d[0]+" "+d[1]);
    }

    public static int[] swap1(int[] x){
        int temp = x[0];
        x[0] = x[1];
        x[1] = temp;
        System.out.println("x swap1: "+x[0]+" "+x[1]);
        return x;
    }

    public static void swap2(int[] x){
        int temp = x[0];
        x[0] = x[1];
        x[1] = temp;
        System.out.println("x swap2: "+x[0]+" "+x[1]);
    }

    public static void swap3(int x1, int x2){
        int [] x = {x1,x2};
        int temp = x[0];
        x[0] = x[1];
        x[1] = temp;
        System.out.println("x swap3:"+ x[0]+" "+x[1]);
        x1=x[0];
        x2=x[1];
        System.out.println("x1 swap3:"+ x1+" x2 swap3: "+x2);
    }
}[[/code]]`,
      explanation: `All three methods do the same swap. The question is **which swaps reach main**, and that depends on what each method was handed.

**swap1** receives the array a itself. An array variable holds a *reference*, so x and a point to the same array. Swapping x[0] and x[1] swaps a's elements, so both lines print **30 10**. swap1 also returns x, so b is a third name for that same array, but nothing prints b.

**swap2** is the same thing without the return value. x and c are the same array, so c is swapped too: **25 15**. The return value of swap1 had nothing to do with the swap reaching main.

**swap3** receives **d[0]** and **d[1]**, which are plain ints. The method gets *copies* of 11 and 33. It builds its own new array x from those copies and swaps that, then copies the values back into x1 and x2. All of those are local to swap3, so inside the method everything shows **33 11**, but d in main is never touched: **11 33**.
[[table]]
Method | What it receives | Does main's array change?
swap1 | the array a (a reference) | yes
swap2 | the array c (a reference) | yes
swap3 | two int values from d | no
[[/table]]

Watch the spacing too. The swap3 labels have no space after the colon (**"x swap3:"** and **"x1 swap3:"**), so the numbers sit right against them.`,
      solutionType: "text",
      solution: `[[text]]x swap1: 30 10
a: 30 10
x swap2: 25 15
c: 25 15
x swap3:33 11
x1 swap3:33 x2 swap3: 11
d: 11 33[[/text]]`,
    },
    {
      id: "8",
      title: "question 8",
      topics: ["Arrays", "File", "Methods", "PrintWriter", "Scanner", "Sorting"],
      prompt: `Write a complete Java program. You **must** provide a comment for each method including **main**, explaining what action(s) each performs.

**Data:** The input data for this program consists of the name of the country followed by the height (in feet) of the tallest and shortest mountains in that country. __All data will be read from one file and all output from main and methods will be written to the same output file.__ The names of the files are your call.

Sample input data:
[[text]]China  7923 4687
Japan 12376 8634
Tibet 14256 6555
Nepal 18923 9356
Peru   8731 2865[[/text]]

Each line of input consists of a country name (one word) followed by two integers: the first representing the height of the tallest mountain in that country (in feet) and the second the height of the shortest mountain in that country. The input file will not have more than 100 countries.

main will invoke methods, that you write, to perform the following tasks:

(a) main will declare and create, but not populate, 3 arrays: an array of String (which will eventually hold the country names) and two arrays of integer (which will eventually hold the tallest and shortest mountain heights in each country). It will pass these 3 arrays to a method **readData** that will instantiate a **Scanner** object to read the name of the country and the tallest and shortest mountains of that country from a file and store them in their respective arrays. The method will return the total number of countries read.

(b) main will invoke a method **computeOverallAvg** that accepts a reference to a **PrintWriter** or **PrintStream** (or whichever output stream you prefer), two arrays of integer (representing the tallest and smallest mountains of each country), an array of double, and an integer representing the total number of countries read by readData. The method will compute the average of the tallest and shortest mountain in each country and store it in the array of double. The method will then compute the overall average mountain height across all countries and print it to the output file.

(c) main will then invoke a method **sort** __two separate times__. The first time it will pass the array of tallest mountains and an integer representing the total number of countries read by readData and sort the array in descending order. The second time it will pass the array of shortest mountains and an integer representing the total number of countries read by readData and sort the array in descending order. You must write a sort method; do not use **Arrays.sort**.

(d) main will then invoke a method **summary** passing the two integer arrays you just sorted in step (c) and print to the same output file passed to computeOverallAvg the three tallest mountains in ascending order and the three smallest mountains in descending order.

Sample output:
[[text]] 3 tallest     3 smallest
 ascending     descending
     12376           6555
     14256           4687
     18923           2865[[/text]]`,
      explanation: `The prompt names every method and says what goes in and out, so most of the work is following it in order.

**main** creates the arrays with room for 100 countries, the most the file can hold. It also creates the **double[]** for the averages, since part (b) passes one in. readData returns how many countries were really read, and that count is passed to every other method so they only look at the filled part of the arrays.

**readData** reads one word and two ints per line with **next()** and **nextInt()**. **hasNext()** stops the loop at the end of the file, and **count < countries.length** stops it if a file ever has more than 100 lines.

**computeOverallAvg** stores each country's average in the double array. Divide by **2.0**, not 2: Tibet's (14256 + 6555) / 2 would drop the .5 in integer division. The same loop adds up the averages, and the overall average is that sum divided by the count:
[[table]]
Country | Tallest | Shortest | Average
China | 7923 | 4687 | 6305.0
Japan | 12376 | 8634 | 10505.0
Tibet | 14256 | 6555 | 10405.5
Nepal | 18923 | 9356 | 14139.5
Peru | 8731 | 2865 | 5798.0
[[/table]]
47153.0 / 5 = **9430.60**.

**sort** is a selection sort that puts the **biggest** value first, since the prompt asks for descending order. Each pass finds the biggest height that is not in place yet and swaps it to the front. The **Bubble sort** tab does the same job by swapping neighbors whenever the left height is the smaller one.

Sorting each height array on its own breaks the link to the country names: after sorting, tallest[0] is 18923 but countries[0] is still China. That is fine here, because the summary only prints heights.

**summary** is where it is easy to slip. Both arrays are now biggest first:
[[table]]
Index | 0 | 1 | 2 | 3 | 4
tallest | 18923 | 14256 | 12376 | 8731 | 7923
shortest | 9356 | 8634 | 6555 | 4687 | 2865
[[/table]]
The three tallest are at the *front*, but they must print ascending, so read indices 2, 1, 0. The three smallest are at the *end*, and they must print descending, which is already their order, so read indices count - 3, count - 2, count - 1. The variable **shown** is 3, or the count if fewer than 3 countries were read, so a short file does not read past the data.

The published answer key's sort is marked descending, but it swaps when the left value is bigger, which sorts ascending. Its summary then reads from the other ends of the arrays to make up for it. That prints the right numbers, but it does not do what part (c) asks.`,
      solution: `import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Spring2024Final {
    public static void main(String[] args) throws FileNotFoundException {
        // Create the arrays, read the countries from the file, print the
        // overall average, sort both height arrays, and print the summary.
        final int MAX_COUNTRIES = 100;
        PrintWriter output = new PrintWriter("output.txt");

        String[] countries = new String[MAX_COUNTRIES];
        int[] tallest = new int[MAX_COUNTRIES];
        int[] shortest = new int[MAX_COUNTRIES];
        double[] averages = new double[MAX_COUNTRIES];

        int count = readData(countries, tallest, shortest);
        computeOverallAvg(output, tallest, shortest, averages, count);

        sort(tallest, count);
        sort(shortest, count);
        summary(output, tallest, shortest, count);

        output.close();
    }

    public static int readData(String[] countries, int[] tallest, int[] shortest)
            throws FileNotFoundException {
        // Read each country's name, tallest mountain, and shortest mountain
        // into the parallel arrays, and return the number of countries read.
        Scanner input = new Scanner(new File("input.txt"));
        int count = 0;

        while (input.hasNext() && count < countries.length) {
            countries[count] = input.next();
            tallest[count] = input.nextInt();
            shortest[count] = input.nextInt();
            count++;
        }

        input.close();
        return count;
    }

    public static void computeOverallAvg(PrintWriter output, int[] tallest, int[] shortest,
            double[] averages, int count) {
        // Store the average of each country's tallest and shortest mountain,
        // then print the average of those averages to the output file.
        double sum = 0;

        for (int i = 0; i < count; i++) {
            // divide by 2.0 so the .5 is kept
            averages[i] = (tallest[i] + shortest[i]) / 2.0;
            sum += averages[i];
        }

        output.printf("Overall average mountain height: %.2f feet%n%n", sum / count);
    }

    public static void sort(int[] heights, int count) {
        // Sort the first count heights in descending order with selection sort.
        for (int i = 0; i < count - 1; i++) {
            int maxIndex = i;

            // find the biggest height that is not in place yet
            for (int j = i + 1; j < count; j++) {
                if (heights[j] > heights[maxIndex]) {
                    maxIndex = j;
                }
            }

            int temp = heights[i];
            heights[i] = heights[maxIndex];
            heights[maxIndex] = temp;
        }
    }

    public static void summary(PrintWriter output, int[] tallest, int[] shortest, int count) {
        // Print the three tallest mountains in ascending order and the three
        // shortest mountains in descending order, from the two sorted arrays.
        int shown = Math.min(3, count);

        output.printf("%10s%15s%n", "3 tallest", "3 smallest");
        output.printf("%10s%15s%n", "ascending", "descending");

        for (int i = 0; i < shown; i++) {
            // tallest is biggest first, so walk the top three backwards;
            // shortest is biggest first, so the last three are already descending
            output.printf("%10d%15d%n", tallest[shown - 1 - i], shortest[count - shown + i]);
        }
    }
}`,
      solutionLabel: "Selection sort",
      alternatives: [
        {
          label: "Bubble sort",
          code: `import java.io.File;
import java.io.FileNotFoundException;
import java.io.PrintWriter;
import java.util.Scanner;

public class Spring2024Final {
    public static void main(String[] args) throws FileNotFoundException {
        // Create the arrays, read the countries from the file, print the
        // overall average, sort both height arrays, and print the summary.
        final int MAX_COUNTRIES = 100;
        PrintWriter output = new PrintWriter("output.txt");

        String[] countries = new String[MAX_COUNTRIES];
        int[] tallest = new int[MAX_COUNTRIES];
        int[] shortest = new int[MAX_COUNTRIES];
        double[] averages = new double[MAX_COUNTRIES];

        int count = readData(countries, tallest, shortest);
        computeOverallAvg(output, tallest, shortest, averages, count);

        sort(tallest, count);
        sort(shortest, count);
        summary(output, tallest, shortest, count);

        output.close();
    }

    public static int readData(String[] countries, int[] tallest, int[] shortest)
            throws FileNotFoundException {
        // Read each country's name, tallest mountain, and shortest mountain
        // into the parallel arrays, and return the number of countries read.
        Scanner input = new Scanner(new File("input.txt"));
        int count = 0;

        while (input.hasNext() && count < countries.length) {
            countries[count] = input.next();
            tallest[count] = input.nextInt();
            shortest[count] = input.nextInt();
            count++;
        }

        input.close();
        return count;
    }

    public static void computeOverallAvg(PrintWriter output, int[] tallest, int[] shortest,
            double[] averages, int count) {
        // Store the average of each country's tallest and shortest mountain,
        // then print the average of those averages to the output file.
        double sum = 0;

        for (int i = 0; i < count; i++) {
            // divide by 2.0 so the .5 is kept
            averages[i] = (tallest[i] + shortest[i]) / 2.0;
            sum += averages[i];
        }

        output.printf("Overall average mountain height: %.2f feet%n%n", sum / count);
    }

    public static void sort(int[] heights, int count) {
        // Sort the first count heights in descending order with bubble sort.
        for (int i = 0; i < count - 1; i++) {
            for (int j = 0; j < count - i - 1; j++) {
                // swap when the left height is smaller, so small heights move to the end
                if (heights[j] < heights[j + 1]) {
                    int temp = heights[j];
                    heights[j] = heights[j + 1];
                    heights[j + 1] = temp;
                }
            }
        }
    }

    public static void summary(PrintWriter output, int[] tallest, int[] shortest, int count) {
        // Print the three tallest mountains in ascending order and the three
        // shortest mountains in descending order, from the two sorted arrays.
        int shown = Math.min(3, count);

        output.printf("%10s%15s%n", "3 tallest", "3 smallest");
        output.printf("%10s%15s%n", "ascending", "descending");

        for (int i = 0; i < shown; i++) {
            // tallest is biggest first, so walk the top three backwards;
            // shortest is biggest first, so the last three are already descending
            output.printf("%10d%15d%n", tallest[shown - 1 - i], shortest[count - shown + i]);
        }
    }
}`,
        },
      ],
    },
  ],
};
