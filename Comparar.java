import java.util.Scanner;
import java.util.Random;

public class Comparar{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random gerador = new Random();
        boolean repetição = true;
        int quantidade;
        String td;
        while(repetição == true){
            System.out.println("Digite o tipo do(s) dado(s) entre:");
            System.out.println("D20, D12, D10, D8, D6 ou D4");
            td = sc.nextString();
            System.out.println("Digite a quantidade do(s) dado(s): ");
            quantidade = sc.nextInt();
            switch(td){
                case "D20":
                    for(int i = 0; i < quantidade; i++){
                        int d20 = gerador.nextInt(20) + 1;
                        System.out.println(d20);
                    }
                    break;
                case "D12":
                    for(int i = 0; i < quantidade; i++){   
                        int d12 = gerador.nextInt(12) + 1;
                        System.out.println(d12);
                    }
                    break;
                case "D10":
                    for(int i = 0; i < quantidade; i++){
                        int d10 = gerador.nextInt(10) + 1;
                        System.out.println(d10);
                    }
                    break;
                case "D8":
                    for(int i = 0; i < quantidade; i++){
                        int d8 = gerador.nextInt(8) + 1;
                        System.out.println(d8);
                    }
                    break;
                case "D6":
                    for(int i = 0; i < quantidade; i++){
                        int d6 = gerador.nextInt(6) + 1;
                        System.out.println(d6);
                    }
                    break;
                case "D4":
                    for(int i = 0; i < quantidade; i++){
                        int d4 = gerador.nextInt(4) + 1;
                        System.out.println(d4);
                    }
                    break;
                default:
                    System.out.println("Tipo de dado inválido, tente novamente.");
            }
        }
    }
}