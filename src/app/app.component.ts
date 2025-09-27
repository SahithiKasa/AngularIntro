import { Component } from '@angular/core';

@Component({
  selector: 'app-root-madan',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {



  //string interpolation -in Angular SI is a way to bind data from the component
  //(ts code)in to html template using double curly brases{{}}
  subjectName: string = "Angular";
  title: string = "Basic APP";
  getCustomerName(): string {
    return "Robert";
  }
  getManagerDetails(): string {
    return "Sahithi";
  }
  //propety Data binding-PDB is a one way data binding technique where you bind a property of an html element to a property 
  //in the typescript component css it uses square brackets[];
  //syntax:[elementProperty]="componentProperty"
  customerRole = "Admin";
  inputtype = "text";
  linkName = "https://misardacademy.com";
  imagesource = "https://misardacademy.com/assets/img/madan.png";


  evtClick() {
    console.log("Button Failed!!!");
  }
  evt2Click() {
    console.log("Hello world");
  }
  evtMouseOver() {
    console.log("Your cursor move to the paragragh");

  }
  evtMouseOver_1(testVAlue: string) {
    console.log(testVAlue);
  }
evtMouseOver_2(eventDetails:MouseEvent){
   // console.log(eventDetails);
    // let a:unknown = "madan";
    // let name = a as string
     let paragraph = eventDetails.target as HTMLParagraphElement;
     //window.alert(paragraph.innerText);   //Third Paragraph
 
   // i want to get the text of the paragraph       //Third Paragraph
 
    //alert message
 
    //i understand target is paragraph element 
 
 
  }
 
 
  evtKeyEvent(eventDetails:KeyboardEvent){
    //console.log(eventDetails);
    let input = eventDetails.target as HTMLInputElement;
    console.log(input.value);
  }
 
 
 
 
 
 
}
 




