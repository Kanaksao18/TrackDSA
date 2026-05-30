public class muilt{
    
    public static void main(String[] args) {
        myThread t1=new myThread("Thread1");
        myThread t2=new myThread("Thread2");
        t1.start();
        t2.start();
        
    }
}
class myThread extends Thread{
   private String name;
    public myThread(String name){
         this.name=name;
    }
    public void run(){
        for(int i=0;i<10;i++){
            System.out.println(name+"--->"+i);
        }
    }

}