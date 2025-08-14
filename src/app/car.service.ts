import { Injectable } from "@angular/core";

@Injectable()
export class Carservice{
    getMecsList(){
        return["John", "Peter"];
    }

    getAvailableSlots(){
        let MorningTime = "10:00AM";
        let AfternoonTime = "02:00PM";
        let EveningTime = "06:00PM";

        return[MorningTime, AfternoonTime, EveningTime]
    }

}
