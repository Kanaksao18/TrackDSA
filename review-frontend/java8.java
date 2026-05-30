import java.util.*;
import java.util.stream.*;
public class java8{
    public static void main(String[] args) {
        // Example of using Java 8 features: Streams and Lambdas
        List<Integer> numbers = Arrays.asList(1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

        // Using Streams to filter even numbers and print them
        numbers.stream()
               .filter(n -> n % 2 == 0)
               .forEach(n -> System.out.println("Even number: " + n));

    List<String> names = Arrays.asList("Alice", "Bob", "Charlie", "David");
    List<String> upperCaseNames = names.stream()
                                       .map(String::toUpperCase)
                                       .collect(Collectors.toList());
    System.out.println("Uppercase Names: " + upperCaseNames);

    //without streams
    List<String> lowerCaseNames = new ArrayList<>();
    for(String name : names){
        lowerCaseNames.add(name.toLowerCase());
    }
    System.out.println("Lowercase Names: " + lowerCaseNames);
    
    //reduce
    List<Integer> nums = Arrays.asList(1, 2, 3, 4, 5);
    int sum = nums.stream()
                  .reduce(0, (a, b) -> a + b);
    System.out.println("Sum of numbers: " + sum);

    //using lambda function use reduce
    int product = nums.stream()
                      .reduce(1, (a, b) -> a * b);
    System.out.println("Product of numbers: " + product);

}

}