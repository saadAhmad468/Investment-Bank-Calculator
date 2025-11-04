import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import type { investmentvalue } from '../investment.model';


@Component({
  selector: 'app-user-input',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './user-input.component.html',
  styleUrl: './user-input.component.css'
})


export class UserInputComponent {

  
@Output() calculate = new EventEmitter<investmentvalue>();

  enterediamount = '1000';
  enteredaamount = '1000';
  enteredeamount = '5';
  enteredyears = '10';


  onsubmit() {
    this.calculate.emit({
      aamount : +this.enteredaamount,
      iamount : +this.enterediamount,
      eamount : +this.enteredeamount,
      years : +this.enteredyears,
      
    })
  }
}
