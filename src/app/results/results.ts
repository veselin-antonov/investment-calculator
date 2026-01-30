import { CurrencyPipe } from '@angular/common';
import { Component, Input } from '@angular/core';
import { ResultsData } from './results.model';

@Component({
  selector: 'app-results',
  imports: [CurrencyPipe],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  @Input() results: ResultsData[] = [];
}
