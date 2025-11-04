import { Component, EventEmitter, Output } from '@angular/core';
import { HeaderComponent } from './header/header.component';
import { UserInputComponent } from './user-input/user-input.component';
import { investmentvalue } from './investment.model';
import { InvestmentResultComponent } from './investment-result/investment-result.component';
@Component({
  selector: 'app-root',
  standalone: true,
  templateUrl: './app.component.html',
  imports: [HeaderComponent, UserInputComponent,InvestmentResultComponent]
})
export class AppComponent {

  resultdata?: {
    
        year: number,
        interest: number,
        valueEndOfYear: number,
        annualInvestment: number,
        totalInterest: number,
        totalAmountInvested: number,
      }[];

  calculateInvestmentResults(data: investmentvalue) {
    const annualData = [];
    let investmentValue = data.iamount;
    const initialInvestment = data.iamount;
    const annualInvestment = data.aamount;
    const expectedReturn = data.eamount;
    const duration = data.years;

    for (let i = 0; i < duration; i++) {
      const year = i + 1;
      const interestEarnedInYear = investmentValue * (expectedReturn / 100);
      investmentValue += interestEarnedInYear + annualInvestment;
      const totalInterest =
        investmentValue - annualInvestment * year - initialInvestment;
      annualData.push({
        year: year,
        interest: interestEarnedInYear,
        valueEndOfYear: investmentValue,
        annualInvestment: annualInvestment,
        totalInterest: totalInterest,
        totalAmountInvested: initialInvestment + annualInvestment * year,
      });
    }

    this.resultdata = annualData;
  }

}

