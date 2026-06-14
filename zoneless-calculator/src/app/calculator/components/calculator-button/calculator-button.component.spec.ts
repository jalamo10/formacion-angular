import { Component, OnInit } from '@angular/core';
import { ComponentFixture, TestBed } from "@angular/core/testing";
import { CalculatorButtonComponent } from './calculator-button.component';


@Component({
    selector: 'test-calculator',
    template: '<calculator-button><span class="projected-content">7</span></calculator-button>',
    imports: [CalculatorButtonComponent]
})
class TestHostComponent { }


describe('CalculatorButtonComponent', () => {

    let component: CalculatorButtonComponent;
    let fixture: ComponentFixture<CalculatorButtonComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [CalculatorButtonComponent]
        });

        fixture = TestBed.createComponent(CalculatorButtonComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();

    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should apply w-1/4 double size is false', () => {
        const htmlElement = fixture.nativeElement as HTMLElement;
        const hostCss = htmlElement.classList.value;

        expect(hostCss).toContain('w-1/4');
    });

    it('should apply w-2/4 double size is true', () => {

        fixture.componentRef.setInput('isDouble', true);
        fixture.detectChanges();

        const htmlElement = fixture.nativeElement as HTMLElement;
        const hostCss = htmlElement.classList.value;

        expect(hostCss).toContain('w-2/4');
    });

    it('should apply is-command class when isCommand is true', () => {

        fixture.componentRef.setInput('isCommand', true);
        fixture.detectChanges();

        const htmlElement = fixture.nativeElement as HTMLElement;
        const hostCss = htmlElement.classList.value;

        const buttonElement = htmlElement.querySelector('button');
        const buttonCss = buttonElement?.classList.value;

        expect(buttonCss).toContain('is-command');

    });

    it('should emit onClick when handleClick is called', () => {
        
        const spy = vi.spyOn(component.onClick, 'emit');

        const buttonElement = fixture.nativeElement.querySelector('button') as HTMLButtonElement;

        expect(buttonElement).toBeTruthy();

        buttonElement.textContent = ' 5 ';
        fixture.detectChanges();

        buttonElement.click();
        expect(spy).toHaveBeenCalled();
        expect(spy).toHaveBeenCalledWith('5');

    });


    it('should set isPressed to true and then false when keyboardPressedStyle is called with matching key', async (done) => {
        
        component.contentValue()!.nativeElement.textContent = ' 5 ';
        
        component.keyboardPressStyle('5');

        expect(component.isPressed()).toBe(true);

        // setTimeout(() => {
        //     expect(component.isPressed()).toBe(false);
        //     done();
        // }, 101);

        await new Promise(resolve => setTimeout(resolve, 101));
        expect(component.isPressed()).toBe(false);
        
        
    });

    it('should NOT set isPressed if key does not match', () => {
        
        component.contentValue()!.nativeElement.textContent = ' 5 ';
        
        component.keyboardPressStyle('8');

        expect(component.isPressed()).toBe(false);

    });

    it('should display projected content', () => {
        
        const fixtureHost = TestBed.createComponent(TestHostComponent);
        fixtureHost.detectChanges();

        const compiled = fixtureHost.nativeElement as HTMLElement;

        expect(compiled.querySelector('.projected-content')?.textContent).toBeTruthy();
        expect(compiled.textContent.trim()).toContain('7');

    });

});