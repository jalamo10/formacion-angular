import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CalculatorComponent } from "./calculator.component";
import { signal } from "@angular/core";
import { CalculatorService } from "@/calculator/services/calculator.service";
import { By } from "@angular/platform-browser";
import { CalculatorButtonComponent } from "../calculator-button/calculator-button.component";


class MockCalculatorServiceComponent {
    resultText = signal('100');
    subResultText = signal('50');
    lastOperatorText = signal('-');
    constructNumber = vi.fn();
}


describe('CalculatorComponent', () => {

    let component: CalculatorComponent;
    let fixture: ComponentFixture<CalculatorComponent>;
    let mockCalculatorService: MockCalculatorServiceComponent;

    beforeEach(() => {
        mockCalculatorService = new MockCalculatorServiceComponent();

        TestBed.configureTestingModule({
            imports: [CalculatorComponent],
            providers: [
                { provide: CalculatorService, useValue: mockCalculatorService }
            ]
        });

        fixture = TestBed.createComponent(CalculatorComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();

    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should have initial values from service', () => {
        expect(component.resultText()).toBe('100');
        expect(component.subResultText()).toBe('50');
        expect(component.lastOperatorText()).toBe('-');
    });

    it('should display values in the template', () => {

        mockCalculatorService.resultText.set('50');
        mockCalculatorService.subResultText.set('10');
        mockCalculatorService.lastOperatorText.set('-');
        fixture.detectChanges();

        const resultTextElement: HTMLElement = fixture.nativeElement.querySelector('[data-result="result-text"]');
        expect(resultTextElement.textContent).toBe('50');

        const subResultTextElement: HTMLElement = fixture.nativeElement.querySelector('[data-sub-result="sub-result-text"]');
        expect(subResultTextElement.textContent).toContain('10 -');


    });

    it('should call constructNumber when handleClick is called', () => {
        component.handleClick('5');
        expect(mockCalculatorService.constructNumber).toHaveBeenCalledWith('5');
    });

    it('should handle keyboard events correctly', () => {

        const event = new KeyboardEvent('keyup', { key: '6' });
        document.dispatchEvent(event);
        expect(mockCalculatorService.constructNumber).toHaveBeenCalledWith('6');

    });

    it('should handle special keyboard events (Enter -> =)', () => {

        const event = new KeyboardEvent('keyup', { key: 'Enter' });
        document.dispatchEvent(event);
        expect(mockCalculatorService.constructNumber).toHaveBeenCalledWith('=');

    });

    it('should handle special keyboard events (Escape -> C)', () => {

        const event = new KeyboardEvent('keyup', { key: 'Escape' });
        document.dispatchEvent(event);
        expect(mockCalculatorService.constructNumber).toHaveBeenCalledWith('C');

    });

    it('should call constructNumber when button is clicked', () => {

        const buttons = fixture.debugElement.queryAll(
            By.directive(CalculatorButtonComponent)
        );

        buttons.forEach(button => {
            const buttonText = button.nativeElement.textContent.trim();
            button.triggerEventHandler('onClick', buttonText);
            expect(mockCalculatorService.constructNumber).toHaveBeenCalledWith(buttonText);
        });

    });

    it('should update resultText signal when service updates', () => {
        
        mockCalculatorService.resultText.set('200');
        fixture.detectChanges();
        expect(component.resultText()).toBe('200');

    });

    it('should have 19 calculator-button components with content projected', () => {
        
        const compiled = fixture.nativeElement as HTMLElement;

        const buttons = compiled.querySelectorAll('calculator-button');
        expect(buttons.length).toBe(19);

        

    });

})