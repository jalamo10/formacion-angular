import { Component, OnInit } from '@angular/core';
import CalculatorViewComponent from "./calculator-view.component";
import { ComponentFixture, TestBed } from "@angular/core/testing";


@Component({
    selector: 'calculator',
    template: '<div>Mock Calculator Component</div>'
})
class MockCalculatorComponent { }


describe('CalculatorView', () => {

    let component: CalculatorViewComponent;
    let fixture: ComponentFixture<CalculatorViewComponent>;

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [CalculatorViewComponent]
        })
            .overrideComponent(CalculatorViewComponent, {
                set: {
                    imports: [MockCalculatorComponent]
                }
            })
            .compileComponents();

        fixture = TestBed.createComponent(CalculatorViewComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();

    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    it('should be render the calculator compoenent', () => {

        const compiled = fixture.nativeElement as HTMLElement;

        expect(compiled.querySelector('calculator')).toBeTruthy();

    });

    it('should have constains specifics css', () => {

        const compiled = fixture.nativeElement as HTMLElement;
        const divElement = compiled.querySelector('div');

        const classNeeded = 'w-full mx-auto rounded-xl bg-gray-100 shadow-xl text-gray-800 relative overflow-hidden'.split(' ');
        expect(divElement).toBeTruthy();
        const classList = divElement?.classList;
        if (classList) {
            classNeeded.forEach(className => {
                expect(classList.contains(className)).toBeTruthy();
            });
        }

    });

});