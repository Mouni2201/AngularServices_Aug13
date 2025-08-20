import { Component } from '@angular/core';
import { CarService } from '../car.service';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css'],
  
})
export class CompAComponent {


 constructor(private carservice:CarService){
 }
    
    mecsList : any;
    carsList:any;
    getMecsList(){
       this.mecsList = this.carservice.getMecsList();
    }

    evtSendMoney(){
      let yourPaymentAmount = "1000Rs";
      this.carservice.getPaymentDetails(yourPaymentAmount);
    }
    getInfoOfBanglore(){
      this.carsList = this.carservice.getAllInfo("Banglore");
    }

  }
  