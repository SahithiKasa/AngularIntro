import { Component } from '@angular/core';

@Component({
  selector: 'app-root-madan',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {

 //1 step
   StudentName = "John";
   StudentLocation = "UK";
   StudentAge  = 20;
   StudentDetails = {
      Mothernme  : "Mery",
      Fathername : "JOhn Sr"
   }
   Hobbies = ["crikcket", "chess"];


   showStudentMessage(event:any , age:number , bookname:string){
      console.log(event);
      console.log(age);
      console.log(bookname);
   }

   showStudnetBooks(eventdeta:any){
       console.log(eventdeta);
   }


 parentMessage="Hello welcome to india!";


dataFromChild: string="";
receiveData(data:string){
   this.dataFromChild = data;
   console.log(data);
}



}




