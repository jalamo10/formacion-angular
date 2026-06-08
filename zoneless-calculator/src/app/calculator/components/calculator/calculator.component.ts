import { ChangeDetectionStrategy, Component, computed, HostListener, inject, OnInit, viewChildren } from '@angular/core';
import { CalculatorButtonComponent } from '../calculator-button/calculator-button.component';
import { homedir } from 'os';
import { CalculatorService } from '@/calculator/services/calculator.service';

@Component({
  selector: 'calculator',
  templateUrl: './calculator.component.html',
  styleUrls: ['./calculator.component.css'],
  imports: [CalculatorButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '(document:keyup)': 'handlerKeyboardEvent($event)'
  }
})
export class CalculatorComponent implements OnInit {

  public calculatorButtons = viewChildren(CalculatorButtonComponent);

  private calculatorService = inject(CalculatorService);

  // get resultText() {
  //   return this.calculatorService.resultText();
  // }
  public resultText = computed(() => this.calculatorService.resultText());
  public subResultText = computed(() => this.calculatorService.subResultText());
  public lastOperatorText = computed(() => this.calculatorService.lastOperatorText());


  constructor() { }

  ngOnInit() {
  }

  handleClick(key: string) {
    this.calculatorService.constructNumber(key);
  }

  // @HostListener('document:keyup', ['$event'])

  handlerKeyboardEvent(event: KeyboardEvent) {

    const keyEquivalents: Record<string, string> = {
      Enter: '=',
      Backspace: 'C',
      Escape: 'C',
      X: 'x',
      "/": '÷',
      "-": '-',
      "+": '+',
      "*": 'x',
    }

    const key = event.key;
    const keyValue = keyEquivalents[key] ?? key;

    this.handleClick(keyValue);

    this.calculatorButtons().forEach(button => {
      button.keyboardPressStyle(keyValue);
    });

  }

}
