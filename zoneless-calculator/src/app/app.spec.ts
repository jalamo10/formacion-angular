import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    }).compileComponents();
  });

  it('should be 4', () => {

    //Arrange
    const num1 = 1;
    const num2 = 2;

    //Act
    const result = num1 + num2;

    //Assert
    expect(result).toBe(3);

  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render router-outlet', () => {

    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const routerOutlet = compiled.querySelector('router-outlet');
    expect(routerOutlet).toBeTruthy();

  });

  it('should render router-outlet with css classes', () => {

    const fixture = TestBed.createComponent(App);
    const compiled = fixture.nativeElement as HTMLElement;

    const classNeeded = 'min-w-screen min-h-screen bg-slate-600 flex items-center justify-center px-5 py-5'.split(' ');
    const divElement = compiled.querySelector('div');
    expect(divElement).toBeTruthy();
    const classList = divElement?.classList;
    if (classList) {
      classNeeded.forEach(className => {
        expect(classList.contains(className)).toBeTruthy();
      }); 
    }

  });


  // it('should render title', async () => {
  //   const fixture = TestBed.createComponent(App);
  //   await fixture.whenStable();
  //   const compiled = fixture.nativeElement as HTMLElement;
  //   expect(compiled.querySelector('h1')?.textContent).toContain('Hello, zoneless-calculator');
  // });
});
