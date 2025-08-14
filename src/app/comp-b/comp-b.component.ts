import { Component } from '@angular/core';
import { Carservice } from '../car.service';

@Component({
  selector: 'app-comp-b',
  templateUrl: './comp-b.component.html',
  styleUrls: ['./comp-b.component.css']
})
export class CompBComponent {
Timings:any;
constructor(private CarService:Carservice){

  this.Timings = this.CarService.getAvailableSlots();
}
}
