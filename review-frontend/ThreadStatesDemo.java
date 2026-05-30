public class ThreadStatesDemo {
    public static void main(String[] args) {
        Thread thread = new Thread();
        System.out.println("State after creation: " + thread.getState());
        
        thread.start();
        System.out.println("State after calling start(): " + thread.getState());
        
        try {
            Thread.sleep(100); // Give the thread some time to start
            System.out.println("State while running: " + thread.getState());
            
            thread.join(); // Wait for the thread to finish
            System.out.println("State after completion: " + thread.getState());
        } catch (InterruptedException e) {
            System.out.println("State after interruption: " + thread.getState());
        }
        System.out.println("\n=== All Thread States Demonstrated ===");
        System.out.println("NEW: Thread created but not started.");

        

    }
}