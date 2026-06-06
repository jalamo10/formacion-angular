import { Component, OnInit } from '@angular/core';
import { CalculatorComponent } from "../../components/calculator/calculator.component";

@Component({
  selector: 'calculator-view',
  templateUrl: './calculator-view.component.html',
  styleUrls: ['./calculator-view.component.css'],
  imports: [CalculatorComponent]
})
export default class CalculatorViewComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
