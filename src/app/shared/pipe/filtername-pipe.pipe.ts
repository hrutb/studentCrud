import { Pipe, PipeTransform } from '@angular/core';
import { Istudent } from '../model/student.model';
import { Istudents } from '../model/student2.model';

@Pipe({
  name: 'filternamePipe'
})
export class FilternamePipePipe implements PipeTransform {

  transform(arr: Istudents[], searchName: string): Istudents[]{
    if(!searchName){
          return arr ;
     };
          let filterArr=arr.filter(ele=>ele.fname.toLowerCase().includes(searchName)) ;
           return filterArr;
       }

}
