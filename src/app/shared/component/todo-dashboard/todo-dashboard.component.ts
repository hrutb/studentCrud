import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Itodo } from '../../model/todo.model';
import { todoArr } from '../../const/todoArr';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.scss']
})
export class TodoDashboardComponent implements OnInit {


  trackTodo(id:number, todo:Itodo){
          return todo.id;
  }

  IsInEditMode:boolean = false ;

 @ViewChild('todoItem') todoItem!:ElementRef;
 @ViewChild('todoContent') todoContent !:ElementRef


// enum userRole{
//         admin,
//         superAdmin,

// }

  constructor(private _snackbar:MatSnackBar) { }

  ngOnInit(): void {

   }

 todoArr:Itodo[] = todoArr;


 snackbar(msg:string){
   this._snackbar.open(msg,'close',{
                        duration:3000
          })
 }

 onAddTodo(){

   let todoObj ={
      id:Date.now() ,
      item:this.todoItem.nativeElement.value,
      content:this.todoContent.nativeElement.value
    }


     this.todoArr.unshift(todoObj);

   this.todoItem.nativeElement.value= "";
   this.todoContent.nativeElement.value= "";

   this.snackbar('Add todo successfully');

 }

onRemove(id:number){
  let getConfirm=  confirm('Are you sure want to delete');
   if(getConfirm){

     let getIndex= this.todoArr.findIndex(ele=>ele.id===id);

       this.todoArr.splice(getIndex,1);
    }

   this.snackbar('Todo deleted successfully');

}

editTodo !:Itodo

onEdit(todo:Itodo){

     this.IsInEditMode =true;
     this.editTodo =todo;

     this.todoItem.nativeElement.value= todo.item;
     this.todoContent.nativeElement.value= todo.content;



}

onUpdate(){
   let updateId= this.editTodo.id;

   let updateObj= {
      id:updateId,
      item:this.todoItem.nativeElement.value ,
      content:this.todoContent.nativeElement.value
   }

   let getIndex = this.todoArr.findIndex(ele=>ele.id===updateId);

   this.todoArr[getIndex]= updateObj;

   this.todoItem.nativeElement.value ="" ;
   this.todoContent.nativeElement.value="";

   this.IsInEditMode =false;


   this.snackbar('Todo updated successfully');


}


}
