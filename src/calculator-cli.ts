import * as readline from 'readline';

// Funciones
import { calculate } from "./calculator";

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Helper para no repetir r1.question en cada paso
const preguntar = ( texto: string ): Promise<string> => {
    return new Promise( resolve => rl.question(texto, resolve));
};

// Obtener los valores ingresados como un string[] y devolverlo como un number[]
const getNumbers = async (): Promise<number[]> => {
    const input = await preguntar('Ingresa los números (Ej: 1, 2, 3): ');
    return input.split(',').map(Number);
};

// Mostrar el resultado
const showResult = ( result: number | null ): void => {
    if (result === null) {
        console.log('Error: operación inválida o división por cero');
    } else {
        console.log(`Resultado: ${result}`);
    }
};

const main = async (): Promise<void> => {
    console.log('\n=============================\n');
    console.log('\n     CLI CALCULATOR       \n');
    console.log('\n=============================\n');

    let continuar: boolean = true;
    let resultado: number | null = null;

    while (continuar) {
        console.log(`
            \n[1] Sumar
            \n[2] Restar
            \n[3] Multiplicar
            \n[4] Dividir
            \n[5] Salir
        `);

        const opcion = await preguntar(`Elige una opción: `);
        

        try {
            switch(opcion.trim()) {
                case '1':
                    resultado = calculate('add', ...await getNumbers());

                    showResult(resultado);

                    break;
                case '2':
                    resultado = calculate('subtract', ...await getNumbers());

                    showResult(resultado);

                    break;
                case '3':                    
                    resultado = calculate('multiply', ...await getNumbers());
                    
                    showResult(resultado);

                    break;
                case '4':
                    const divisor = await preguntar('Ingresa el divisor: ');
                    const dividendo = await preguntar('Ingresa el dividendo: ')

                    resultado = calculate('divide', Number(divisor), Number(dividendo));
                    
                    showResult(resultado);
                    
                    break;
                case '5':
                    continuar = false;
                    rl.close();
                    break;
                default:
                    throw new Error('Opción invalida');
            }
        } catch (error) {
            if (error instanceof Error) console.log(`${error.message}`);
        }
    }
};

main();