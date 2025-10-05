//Treat this class as component     //set of feature
import { Component } from "@angular/core";


//Create , Registeration , Use

// html , css , ts

@Component(
    {
        selector: 'comp-A',
        templateUrl: './compA.component.html',
        styleUrls: ['./compA.component.css']
    }
)
export class CompAComponent {
    divColor = "green";
    fontColor = 'white';


    isAdmin = true;





    btnClick() {
        this.divColor = "blue";
        this.fontColor = 'black';
    }



    colorType = "brown";
    employeeType = "Bad";


    dummyKey = "madan!1234";

    //myPasswordKey = "!223444!!!*88866^&^";

    myPasswordKey = "**************";


    RoleID = 10;   //Adminstartor

    myName = "mohan";



    evtClickMe(element: any, element1: any) {
        console.log(element);
        console.log(element1);
    }


    //                      0        1      2
    Studentnames = ["Ram", "Sam", "John"];


    Students = [
        { id: 101, name: "Ram" },
        { id: 201, name: "Sam" },
        { id: 301, name: "John" }
    ];


    studnetID = 100;   //Ram


    ///list of data each value print 

    //foreach , for 


    // switch(____)
    //    case
    //    case



    //  if(true)
    //  {
    //          ////////

    //  }
    //  else {  }
        
//ngclass prac//
    status = 'busy';





    isActive = false;

    toggleActive() {
        this.isActive = !this.isActive;
    }



showValue(value: string) {
    alert('You entered: ' + value);
  }

//ngif -else practice//

isLoggedIn = false;
 
  toggleLogin() {
    this.isLoggedIn = !this.isLoggedIn;
  }
  
//ngfor prac//

students=[
    {name:'sahithi',age:22},
    {name:'akhi',age:24},
     {name:'sam',age:22},
]
//example 2//

fruits=['Apple','Banana','Cherry','Mango'];


//ng switch prac//
day='Monday';


}




  


