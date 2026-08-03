import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudent } from '../../model/student.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student-dashboard',
  templateUrl: './student-dashboard.component.html',
  styleUrls: ['./student-dashboard.component.scss']
})



export class StudentDashboardComponent implements OnInit {
      IsInEditMode :boolean = false;
      editStudent!:Istudent;


//TrackBy : It will not recreate UI 




trackStudent(index:number, std:Istudent){
         return std.id;
}

 studentArr:Istudent[] = [
  { id: 1, fname: "Aarav", lname: "Sharma", email: "aarav.sharma@example.com", contact: +91-9876543210 },
  { id: 2,  fname: "Priya", lname: "Mehta", email: "priya.mehta@example.com", contact: +91-9123456780 },
  { id: 3, fname: "Rohan", lname: "Patel", email: "rohan.patel@example.com", contact: +91-9988776655 },
  { id: 4, fname: "Sneha", lname: "Iyer", email: "sneha.iyer@example.com", contact: +91-9090909090 },
  { id: 5, fname: "Karan", lname: "Singh", email: "karan.singh@example.com", contact: +91-9191919191 }
];
  constructor(private _snackbar:MatSnackBar) { }


  @ViewChild("fname") fname!:ElementRef ;
  @ViewChild("lname") lname!:ElementRef ;
  @ViewChild("email") email!:ElementRef ;
  @ViewChild("contact") contact!:ElementRef ;


  ngOnInit(): void {
  }

  onStudentAdd(){

   let studentObj =  {
          id :Date.now() ,
        fname:this.fname.nativeElement.value ,
        lname:this.lname.nativeElement.value ,
        email:this.email.nativeElement.value ,
        contact:this.contact.nativeElement.value ,
     }

    this.studentArr.unshift(studentObj);

      this.fname.nativeElement.value="";
      this.lname.nativeElement.value="";
      this.email.nativeElement.value="";
      this.contact.nativeElement.value="";

      this._snackbar.open("Student is addeded successfully..",'close', {
                duration:3000
      })
  }


  onRemove(id:number){
     let getConfirm= confirm('Are you sure you want to delete!');

      if(getConfirm){
          let getIndex = this.studentArr.findIndex(ele=>ele.id===id);
          this.studentArr.splice(getIndex,1);
        }



  }

  onEdit(student:Istudent){
      this.editStudent = student ;
      this.IsInEditMode = true ;

      this.fname.nativeElement.value = student.fname ;
      this.lname.nativeElement.value = student.lname ;
      this.email.nativeElement.value = student.email ;
      this.contact.nativeElement.value = student.contact ;

  }



  onStudentUpdate(){
      let updateId= this.editStudent.id;

     let getIndex =this.studentArr.findIndex(ele=>ele.id===updateId);

      let updateObj ={
          fname:this.fname.nativeElement.value,
          lname:this.lname.nativeElement.value,
          email:this.email.nativeElement.value,
          contact:this.contact.nativeElement.value,
          id:updateId
      }

      this.studentArr[getIndex]= updateObj;

      this.fname.nativeElement.value="";
      this.lname.nativeElement.value="";
      this.email.nativeElement.value="";
      this.contact.nativeElement.value="";

      this._snackbar.open("Student is udpateed successfully..",'close', {
                duration:3000
      })



     this.IsInEditMode= false;
  }


}
