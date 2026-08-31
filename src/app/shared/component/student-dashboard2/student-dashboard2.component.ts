import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Istudents } from '../../model/student2.model';
import { students } from '../../const/studentArr';
import { identifierName } from '@angular/compiler';
import { todoArr } from '../../const/todoArr';
import { SnackbarService } from '../services/snackbar.service';



@Component({
  selector: 'app-student-dashboard2',
  templateUrl: './student-dashboard2.component.html',
  styleUrls: ['./student-dashboard2.component.scss']
})
export class StudentDashboard2Component implements OnInit {

     IsInEditMode :boolean = false;
     editStudent !:Istudents ;

    @ViewChild('fname')  fname!:ElementRef;
    @ViewChild('lname') lname !:ElementRef;
    @ViewChild('email')  email !:ElementRef;
    @ViewChild('contact') contact !:ElementRef;

    searchName!:string;

   trackStudent(index:number, student:Istudents){
           return student.id;
   }



  constructor(
              private _snackbar:SnackbarService
  ) { }

  ngOnInit(): void {
  }

 studentArr:Istudents[]= students;

  onAddStudent(){
     let studentObj ={
          fname :this.fname.nativeElement.value ,
          lname :this.lname.nativeElement.value ,
          email :this.email.nativeElement.value ,
          contact :this.contact.nativeElement.value ,
          id:Date.now()
        }

        this.studentArr.unshift(studentObj);

          this.fname.nativeElement.value = "";
          this.lname.nativeElement.value = "";
          this.email.nativeElement.value = "";
          this.contact.nativeElement.value = "";


          this. _snackbar.snackbar("New todo added successfully");

      }

   onRemove(id:number) {

     let getConfirm = confirm('Are you sure u want to delete..!');
           if(getConfirm){
               let getIndex = this.studentArr.findIndex(ele=>ele.id=== id);
                  this.studentArr.splice(getIndex,1);
           }

      this. _snackbar.snackbar("New todo deleted successfully");

    }



     onEdit(student:Istudents){

        this.editStudent = student;

        this.IsInEditMode =true;

        this.fname.nativeElement.value= student.fname;
        this.lname.nativeElement.value= student.lname;
        this.email.nativeElement.value= student.email;
        this.contact.nativeElement.value= student.contact;



      }



    onUpdate(){

        let updateId =this.editStudent.id ;


        let updateObj= {

            fname:this.fname.nativeElement.value ,
            lname: this.lname. nativeElement.value ,
            email:this.email.nativeElement.value ,
            contact:this.contact.nativeElement.value ,
            id:Date.now()
        }

        let getIndex = this.studentArr.findIndex(ele=>ele.id===updateId);
          this.studentArr[getIndex] = updateObj;

          this.IsInEditMode =false ;

          this.fname.nativeElement.value   = "";
          this.lname.nativeElement.value   = "";
          this.email.nativeElement.value   = "";
          this.contact.nativeElement.value = "" ;

          this. _snackbar.snackbar("New todo Updated successfully");


        }



    }

