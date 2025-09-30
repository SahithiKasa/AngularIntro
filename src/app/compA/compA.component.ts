//Treat this class as component     //set of feature
import { Component } from "@angular/core";


//Create , Registeration , Use

// html , css , ts

@Component(
    {
        selector    : 'comp-A',
        templateUrl : './compA.component.html',
        styleUrls   : ['./compA.component.css']
    }
)
export class CompAComponent{
 divColor = "green";
     fontColor = 'white';


     isAdmin = false;

     
     
     
     
     btnClick(){
        this.divColor = "red";
        this.fontColor = 'yellow';
     }

}
