public class mul{
    public static void main(String[] args) {
        int a = 177;
        int b = 85;
        int mul = a * b;
        System.out.println("The multiplication of " + a + " and " + b + " is: " + mul);

        try{
            int x = 10/0;
            System.out.println("Result: " + x);
        } catch (ArithmeticException e){
            System.out.println("Error: Division by zero is not allowed.");
        }
    }
}