import { Component, ElementRef, Host, HostBinding, input, OnInit, output, signal, viewChild } from '@angular/core';

@Component({
  selector: 'calculator-button',
  templateUrl: './calculator-button.component.html',
  styleUrls: ['./calculator-button.component.css'],
  host: {
    class: 'w-1/4 border-r border-b border-indigo-400',
    '[class.w-2/4]': 'isDouble()',
  }
})
export class CalculatorButtonComponent implements OnInit {

  public isPressed = signal(false);
  public onClick = output<string>();
  public contentValue = viewChild<ElementRef<HTMLButtonElement>>('button');

  public isCommand = input(false);
  public isDouble = input(false);

  // @HostBinding('class.w-2/4') get isDoubleClass() {
  //   return this.isDouble();
  // }

  // @HostBinding('class.w-1/4') get isSimpleClass() {
  //   return !this.isDouble();
  // }

  constructor() { }

  ngOnInit() {
  }

  handleClick() {
    if (this.contentValue()?.nativeElement) {
      this.onClick.emit(this.contentValue()!.nativeElement.textContent?.trim() || '');
    }
  }

  keyboardPressStyle(key: string) {
    if (!this.contentValue()) return;

    const value = this.contentValue()!.nativeElement.textContent?.trim();

    if (value != key) return;

    this.isPressed.set(true);

    setTimeout(() => {
      this.isPressed.set(false);
    }, 100);
  }

}
