import { Component } from '@angular/core';
import { Carservice } from '../car.service';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css'],
  providers:[Carservice],
})
export class CompAComponent {


  constructor(private carService:Carservice){

  }
  mecsList : any;
    carsListInfo :any;
    getMecsList(){
       this.mecsList = this.carService.getMecsList();
  }
}
