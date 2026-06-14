import { Service, signal } from '@angular/core';


const numbers = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
const operators = ['+', '-', '*', '/'];
const specials = ['%', '+/-', '.', '=', 'C', 'Backspace'];

@Service()
export class CalculatorService {

    public resultText = signal('0');
    public subResultText = signal('0');
    public lastOperatorText = signal('+');


    public constructNumber(value: string): void {

        //validar iput
        if (![...numbers, ...operators, ...specials].includes(value)) {
            console.warn('Invalid input', value);
            return;
        }

        if (value === '=') {
            this.calculateResult();

            return;
        }

        if (value === 'C') {
            this.resultText.set('0');
            this.subResultText.set('0');
            this.lastOperatorText.set('+');
            return;
        }

        if (value === 'Backspace') {
            const currentValue = this.resultText();
            if (currentValue.length > 1) {
                this.resultText.set(currentValue.slice(0, -1));
                const newValue = this.resultText();
                if (newValue === '' || newValue === '-') {
                    this.resultText.set('0');
                }
            } else {
                this.resultText.set('0');
            }
            return;
        }

        //aplicar operadores
        if (operators.includes(value)) {

            this.calculateResult();

            this.lastOperatorText.set(value);
            this.subResultText.set(this.resultText());
            this.resultText.set('0');
            return;
        }

        //aplicar especiales
        if (value === '+/-') {
            const currentValue = this.resultText();
            if (currentValue.startsWith('-')) {
                this.resultText.set(currentValue.slice(1));
            } else {
                this.resultText.set('-' + currentValue);
            }
            return;
        }

        if (value === '%') {
            const currentValue = parseFloat(this.resultText());
            this.resultText.set((currentValue / 100).toString());
            return;
        }

        if (this.resultText().length >= 10) {
            console.warn('Invalid input length', value);
            
            return;
        }

        //aplicar numeros
        if ((numbers.includes(value) || value === '.') && !this.resultText().includes('.')) {
            const currentValue = this.resultText();
            if (currentValue === '0' && value !== '.') {
                this.resultText.set(value);
            } else {
                this.resultText.set(currentValue + value);
            }
            return;
        }

        if (value === '.') {
            const currentValue = this.resultText();
            if (!currentValue.includes('.')) {
                this.resultText.set(currentValue + '.');
            }
            return;
        }

        this.resultText.update(current => current + value);

    }

    public calculateResult(): void {
        const num1 = parseFloat(this.subResultText());
        const num2 = parseFloat(this.resultText());
        const operator = this.lastOperatorText();

        let result: number;

        switch (operator) {
            case '+':
                result = num1 + num2;
                break;
            case '-':
                result = num1 - num2;
                break;
            case '*':
            case 'x':
                result = num1 * num2;
                break;
            case '/':
                result = num2 !== 0 ? num1 / num2 : 0; // Evitar división por cero
                break;
            default:
                result = num2; // Si no hay operador, el resultado es el número actual
        }

        this.resultText.set(result.toString());
        this.subResultText.set('0');
        this.lastOperatorText.set('+');
    }

}
