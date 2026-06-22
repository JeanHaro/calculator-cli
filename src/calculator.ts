export type operationsType = (...numbers: number[]) => number

export const add: operationsType = ( ...numbers ) => numbers.reduce( (accum, currentValue) => accum + currentValue ); 

export const subtract: operationsType = ( ...numbers ) => numbers.reduce( (accum, currentValue) => accum - currentValue );

export const multiply: operationsType = ( ...numbers ) =>  numbers.reduce( (accum, currentValue) => accum * currentValue );

export const divide = ( a: number, b: number): number | null => (b === 0) ? null : a / b;

export const calculate = ( operation: string, ...numbers: number[] ): number | null => {
    switch (operation) {
        case 'add':         return add(...numbers);
        case 'subtract':    return subtract(...numbers);
        case 'multiply':    return multiply(...numbers);
        case 'divide':      return divide( numbers[0], numbers[1]);
        default:            return null;
    }
}
