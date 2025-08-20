import { EventEmitter, Injectable } from "@angular/core";
import { hydCarService } from "./hydCarService";

@Injectable()
export class CarService{

   constructor(private hydCarservice:hydCarService){

   }
    getMecsList(){
        return ["John" , "Peter"];
      }

      getAvailableSlots(){
         let morningTime   = "10:00 AM" ;
         let afterNoonTime = "2:00 PM";
         let eveningTime   = "5:00 PM";

         return [morningTime, afterNoonTime , eveningTime];
      }

      moneyEventEmitter = new EventEmitter<any>();
      
      getPaymentDetails(moneyNotify:any){
         this.moneyEventEmitter.emit(moneyNotify);
      }

      getAllInfo(location:string){
         if(location == "Banglore"){
            return "carsList:20000";
         }
         else if(location == "Hyderabad"){
            let info = this.hydCarservice.getCarsListOfHyderabad();
            return info;
         }

         else{
            return "No Service";
         }
         return null;
      }
}
