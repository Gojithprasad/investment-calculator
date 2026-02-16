import { Component, EventEmitter, Output, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InvestService } from '../invest-service';

@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})
export class UserInputComponent {
 

  
  initialInvestment = signal('0');
  annualContribution = signal('0');
  expectedReturnRate = signal('7');
  duration = signal('0');
 
  constructor(private investService: InvestService) {}

  onSubmit() {
    this.investService.CalculateInvestmentResults({
      initialInvestment: +this.initialInvestment(),
      annualInvestment: +this.annualContribution(),
      expectedReturn: +this.expectedReturnRate(),
      duration: +this.duration()
    });
  }


}
