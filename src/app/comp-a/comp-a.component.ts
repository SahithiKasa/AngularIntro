import { Component,Input,Output,EventEmitter } from '@angular/core';

@Component({
  selector: 'app-comp-a',
  templateUrl: './comp-a.component.html',
  styleUrls: ['./comp-a.component.css']
})
export class CompAComponent {
 //3rd step
  @Input("inputStudentName")     inputStudentName:any;
  @Input("inputStudentLocation") inputStudentLocation:any;
  @Input("inputStudentAge")      inputStudentAge:any;
  @Input("inputStudentDetails")  inputStudentDetails:any;
  @Input("inputStudentHobbies")  inputStudentHobbies:any;




  ShowStudent(){
      console.log(this.inputStudentName);
      console.log(this.inputStudentLocation);
      console.log(this.inputStudentAge);
      console.log(this.inputStudentDetails);
      console.log(this.inputStudentHobbies);


    // 2. passing data
     this.SendStudent.emit("I am fine .. No worries");
    
  }


  evtSudentBooks(){
      this.SendStudentSubjects.emit(["js" , "ts" , "html" , "angular"]);   
  }

  // 1 step - declaration
                                            //class  --> carry your message from one comp to other comp
  @Output("SendStudent")  SendStudent = new EventEmitter<string>();
                                           //class  --> carry your message from one comp to other comp
  @Output("SendStudentSubjects")  SendStudentSubjects = new EventEmitter<string[]>();



@Input() message!:string;



@Output() childEvent=new EventEmitter<string>();

sendData() {
  this.childEvent.emit("Data from child");

}
}









