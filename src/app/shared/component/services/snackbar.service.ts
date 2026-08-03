import { Injectable } from "@angular/core";
import { MatSnackBar } from "@angular/material/snack-bar";




@Injectable({
           providedIn:"root"
})
export class  SnackbarService{


constructor(private _snackbar:MatSnackBar){}

  snackbar(Msg:string){
      this._snackbar.open(Msg,'close',{
            duration:3000,
            horizontalPosition:'center',
            verticalPosition:'bottom'
       })
     }


}



