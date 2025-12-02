import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {Title} from './title';
import { Observable, timeout } from 'rxjs';
import { range} from 'rxjs';
import {map, filter} from 'rxjs/operators';
import { observableToBeFn } from 'rxjs/internal/testing/TestScheduler';

interface TitleResponse{
  titles: Title[]
}
interface FullResponse{
  plot:string;
}
@Injectable({
  providedIn: 'root'
})
export class ApiMasterService {
// BEurl:string ="http://192.168.178.13/api"
 BEurl:string ="http://localhost:5000"
  constructor(private http: HttpClient) { }
  updateMovieList():Observable<any>
  {
    return this.http.get<string[]>(this.BEurl+"/updateMovie").pipe(
      map(response =>{var Json:string[] = response;
        return Json;})

    )
  }
  getTitleByID(ID: string):Observable<any>{
    console.log("reached 1")
    return this.http.get<FullResponse>("https://api.imdbapi.dev/titles/"+ID).pipe(
      map(response =>{
        console.log("here is response" + response)

        return response;
      })
    )
  }
  getSearchByTitle(Name :string):Observable<Title> //takes search Query as Input and returns a Title OBj
  {
    return this.http.get<TitleResponse>("https://api.imdbapi.dev/search/titles?query="+Name).pipe(
      map(response => {
        console.log(response)
        var JsonObj = response.titles;
        if (JsonObj == undefined){
          console.log(response + Name +"here error !!!")
          let tempo = new Title
          tempo.primaryTitle = Name;
          return tempo;
        }

        else{

        return JsonObj[0];
        }
        console.log(JsonObj[0].primaryTitle);

    }))
  }
  getMovieList():Observable<Title[]>{
    return this.http.get<Title[]>(this.BEurl+"/getMovieList").pipe(
      map(response =>{
        console.log(response)
        return response
      })
    )
  }

  putMovieList(movArr: Title[]){
    console.log("put requested")
    this.http.put(this.BEurl+"/putMovieList",movArr).subscribe(
      result =>{console.log(result)}
    )

  }
  putNewestMovie(pMovie: Title){
    this.http.put(this.BEurl+"/putNewestMovie",pMovie).subscribe(result=>{console.log(result)})
  }
  getNewestMovie():Observable<Title>{
    return this.http.get<Title>(this.BEurl+"/getNewestMovie").pipe(
      map(response=>{return response})
    )
  }
}


