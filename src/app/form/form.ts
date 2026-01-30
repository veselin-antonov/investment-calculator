import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputData } from '../results/results.model';

@Component({
  selector: 'app-form',
  imports: [FormsModule],
  templateUrl: './form.html',
  styleUrl: './form.css',
})
export class Form {
  inputInitialInvestment = 0;
  inputAnnualInvestment = 0;
  inputExpectedReturn = 0;
  inputDuration = 0;

  @Output() calculate: EventEmitter<InputData> = new EventEmitter<InputData>();

  onSubmit() {
    this.calculate.emit({
      initialInvestment: this.inputInitialInvestment,
      annualInvestment: this.inputAnnualInvestment,
      expectedReturn: this.inputExpectedReturn,
      duration: this.inputDuration,
    });

    this.inputInitialInvestment = 0;
    this.inputAnnualInvestment = 0;
    this.inputExpectedReturn = 0;
    this.inputDuration = 0;
  }
}
