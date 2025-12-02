import { Injectable } from '@angular/core';
import { Movie } from './movie';
import { Title } from './title';

@Injectable({
  providedIn: 'root'
})
export class GlobalVarServiceService {

  searchResult :Title[] = [];
  setSearchResult(p:Title[]){
    this.searchResult = p;
  }
  constructor() { }
  pickedMovie:Title = new Title;
  setPickedMovie(pMovie:Title){
    this.pickedMovie = pMovie;
  }


}

