import { TestBed } from '@angular/core/testing';
import { CalculatorService } from './calculator.service';

describe('CalculatorService', () => {

    let service: CalculatorService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(CalculatorService);

        vi.resetAllMocks();

    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should be created with default values', () => {
        expect(service.resultText()).toBe('0');
        expect(service.subResultText()).toBe('0');
        expect(service.lastOperatorText()).toBe('+');
    });

    it('should set resultText, subResultText to "0" when C is pressed', () => {
        service.resultText.set('123');
        service.subResultText.set('456');
        service.lastOperatorText.set('*');

        service.constructNumber('C');

        expect(service.resultText()).toBe('0');
        expect(service.subResultText()).toBe('0');
        expect(service.lastOperatorText()).toBe('+');
    });

    it('should update resultText with number input', () => {
        service.constructNumber('1');
        service.constructNumber('2');
        service.constructNumber('3');
        expect(service.resultText()).toBe('123');
    });

    it('should handle operators correctly', () => {

        service.resultText.set('12345');
        service.constructNumber('-');

        expect(service.resultText()).toBe('0');
        expect(service.subResultText()).toBe('12345');
        expect(service.lastOperatorText()).toBe('-');

        service.resultText.set('12');
        service.constructNumber('*');

        expect(service.resultText()).toBe('0');
        expect(service.lastOperatorText()).toBe('*');

    });

    it('should calculate result correctly for addition', () => {

        service.constructNumber('1');
        service.constructNumber('+');
        service.constructNumber('2');
        service.constructNumber('=');

        expect(service.resultText()).toBe('3');

    });

    it('should calculate result correctly for subtraction', () => {

        service.constructNumber('5');
        service.constructNumber('-');
        service.constructNumber('3');
        service.constructNumber('=');

        expect(service.resultText()).toBe('2');

    });

    it('should calculate result correctly for multiplication', () => {

        service.constructNumber('4');
        service.constructNumber('*');
        service.constructNumber('6');
        service.constructNumber('=');

        expect(service.resultText()).toBe('24');

    });

    it('should calculate result correctly for division', () => {

        service.constructNumber('8');
        service.constructNumber('/');
        service.constructNumber('2');
        service.constructNumber('=');

        expect(service.resultText()).toBe('4');

    });

    it('should handle decimal point correctly', () => {

        service.constructNumber('1');
        service.constructNumber('.');
        service.constructNumber('5');
        service.constructNumber('+');
        service.constructNumber('2');
        service.constructNumber('=');

        expect(service.resultText()).toBe('3.5');

        service.constructNumber('C');

        expect(service.resultText()).toBe('0');

        service.constructNumber('1');
        service.constructNumber('.');
        service.constructNumber('.');
        service.constructNumber('5');

        expect(service.resultText()).toBe('1.5');

        service.constructNumber('C');

        service.constructNumber('1');
        service.constructNumber('.');
        service.constructNumber('.');
        service.constructNumber('5');
        service.constructNumber('.');
        service.constructNumber('.');

        expect(service.resultText()).toBe('1.5');

    });

    it('should handle decimal point starting with 0', () => {

        service.constructNumber('.');
        service.constructNumber('5');

        expect(service.resultText()).toBe('0.5');

    });

    it('should handle sign change +/-', () => {

        service.resultText.set('5');
        service.constructNumber('+/-');

        expect(service.resultText()).toBe('-5');

        service.constructNumber('+/-');

        expect(service.resultText()).toBe('5');

    });

    it('should handle backspace', () => {

        service.resultText.set('12345');
        service.constructNumber('Backspace');

        expect(service.resultText()).toBe('1234');

        service.constructNumber('Backspace');
        service.constructNumber('Backspace');
        service.constructNumber('Backspace');
        service.constructNumber('Backspace');

        expect(service.resultText()).toBe('0');

    });

    it('should handle backspace with negative numbers', () => {

        service.resultText.set('-12345');
        service.constructNumber('Backspace');

        expect(service.resultText()).toBe('-1234');

        service.constructNumber('Backspace');
        service.constructNumber('Backspace');
        service.constructNumber('Backspace');
        service.constructNumber('Backspace');
        service.constructNumber('Backspace');

        expect(service.resultText()).toBe('0');

    });

    it('should handle max length', () => {

        const consoleSpy = vi.spyOn(console, 'warn');
        consoleSpy.mockImplementation(() => { });

        for (let i = 0; i < 20; i++) {
            service.constructNumber('1');
        }

        expect(service.resultText()).toBe('1111111111');

        expect(consoleSpy).toHaveBeenCalled();
        expect(consoleSpy).toHaveBeenCalledTimes(10);

    });

    it('should handle invalid input', () => {
        const consoleSpy = vi.spyOn(console, 'warn');
        consoleSpy.mockImplementation(() => { });

        service.constructNumber('a');
        expect(service.resultText()).toBe('0');

        expect(consoleSpy).toHaveBeenCalledWith('Invalid input', 'a');

    });

    it('should handle negative zero input correctly', () => {
        service.resultText.set('-0');
        service.constructNumber('+/-');

        expect(service.resultText()).toBe('0');

    });

});