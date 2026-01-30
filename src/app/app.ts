import { Component } from '@angular/core';
import { Form } from './form/form';
import { Header } from './header/header';
import { Results } from './results/results';
import { InputData, ResultsData } from './results/results.model';


function calculateInvestmentResults(inputData: InputData): ResultsData[] {
  const annualData: ResultsData[] = [];
  const { initialInvestment, annualInvestment, expectedReturn, duration } = inputData;

  let investmentValue = initialInvestment;

  for (let i = 0; i < duration; i++) {
    const year = i + 1;
    const interestEarnedInYear = investmentValue * (expectedReturn / 100);
    investmentValue += interestEarnedInYear + annualInvestment;
    const totalInterest = investmentValue - annualInvestment * year - initialInvestment;
    annualData.push({
      year: year,
      investmentValue: investmentValue,
      interestYear: interestEarnedInYear,
      totalInterest: totalInterest,
      investedCapital: initialInvestment + annualInvestment * year,
    });
  }

  return annualData;
}
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.html',
  imports: [Header, Form, Results],
})
export class AppComponent {
  resultsData: ResultsData[] = [];

  onCalculate(inputData: InputData) {
    this.resultsData = calculateInvestmentResults(inputData);
  }}
