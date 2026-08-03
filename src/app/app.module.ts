import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { StudentDashboardComponent } from './shared/component/student-dashboard/student-dashboard.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import {MatButtonModule} from '@angular/material/button' ;
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { TodoDashboardComponent } from './shared/component/todo-dashboard/todo-dashboard.component';
import {MatToolbarModule} from '@angular/material/toolbar';
import { StudentDashboard2Component } from './shared/component/student-dashboard2/student-dashboard2.component';



@NgModule({
  declarations: [
    AppComponent,
    StudentDashboardComponent,
    TodoDashboardComponent,
    StudentDashboard2Component
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    MatButtonModule ,
    MatIconModule,
    MatSnackBarModule,
    MatToolbarModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
