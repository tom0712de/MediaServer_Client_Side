import { Component } from '@angular/core';
import { ApiMasterService } from '../api-master.service';
import { Movie } from '../movie';
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { range} from 'rxjs';
import {map, filter, switchMap} from 'rxjs/operators';
import { Router } from '@angular/router';
import { GlobalVarServiceService } from '../global-var-service.service';
import { FormsModule } from '@angular/forms';
import { Observable, timeout } from 'rxjs';
import { Title } from '../title';
@Component({
selector: 'app-main',
standalone: true,
imports: [CommonModule],
templateUrl: './main.component.html',
styleUrl: './main.component.css'
})
export class MainComponent {

constructor(private api :ApiMasterService, private router: Router,private gvs:GlobalVarServiceService, private NgModule:NgModule){}
MovieList:Title[] = [];
isOn = false;
newestMovie:Title = <Title>{};
extendedInfo:boolean = false;
inputSearch:string = "early string";
ngOnInit(){
 //everytime update si called file are pushed
  this.api.getNewestMovie().subscribe((result) =>{this.newestMovie = result; console.log(result)});
    this.MovieList.length = 0;
  this.setMovieList().subscribe((result) => {this.MovieList = result
    //this.getMovieDataIMDB(2).subscribe((result) => {console.log(this.MovieList);})
    for(let i = 0;i<this.MovieList.length;i++){
          console.log("we are gettin data")
          if(this.MovieList[i].plot == "noInfo"){

            this.getMovieDataIMDB(i).subscribe((result)=>{})
          }
      }
    });
  if(this.newestMovie.plot == "noInfo"){ //muss in BE speichern ):
      this.api.getNewestMovie().subscribe((result)=> {this.newestMovie = result;

      this.api.putNewestMovie(this.newestMovie)});
    }



}

goVideoPlayer(pMovie:Title){
    this.gvs.setPickedMovie(pMovie);
    this.router.navigate(["/videoPlayer"])
  }


onSubmit(){
    console.log(this.inputSearch)
    console.log(this.gvs.searchResult)
    this.gvs.setSearchResult(this.getSearchList(this.inputSearch));
    console.log(this.gvs.searchResult)
    //this.router.navigate(["/search"]);
  }

setMovieList():Observable<any>{
  let arr:Title[]=[]
 return this.api.updateMovieList().pipe(switchMap(response=>
  {

   return this.api.getMovieList().pipe(map(response =>{
        return response}))

  }

  ))}


getMovieDataIMDB(id:number):Observable<any>{
  let tempName = this.MovieList[id].path.split("/")
  tempName = tempName[tempName.length-1].split(".")

  return this.api.getSearchByTitle(tempName[0]).pipe(
        switchMap(response =>{
          this.MovieList[id].id = response.id
          this.MovieList[id].primaryTitle = response.primaryTitle
          this.MovieList[id].primaryImage.url = response.primaryImage.url
          //get more info from second endpoint via ID
          console.log("try with id" + this.MovieList[id].id)
          return this.api.getTitleByID(this.MovieList[id].id).pipe(
          map(response=> {
            this.MovieList[id].plot = response.plot
            this.MovieList[id].genres = response.genres
            console.log(this.MovieList[id].plot+"hereee")
            this.api.putNewestMovie(this.MovieList[id])
            console.log("check1")
            this.api.putMovieList(this.MovieList)
            this.newestMovie = this.MovieList[id]

            return;
          }))



          }
          //add more
          )

    )}
getSearchList(Input:string):Title[]{
    let arr:Title[] = []
    for (let i=0; i<this.MovieList.length;i++){
      if(this.MovieList[i].primaryTitle.toLowerCase().includes(Input.toLowerCase())){
        arr.push(this.MovieList[i]);
      }
    }
    return arr
  }

}
