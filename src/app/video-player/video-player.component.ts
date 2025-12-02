import { Component } from '@angular/core';
import { GlobalVarServiceService } from '../global-var-service.service';



@Component({

  selector: 'app-video-player',
  standalone: true,
  imports: [],
  templateUrl: './video-player.component.html',
  styleUrl: './video-player.component.css'

})



export class VideoPlayerComponent {
  constructor(private gvs:GlobalVarServiceService){}

  source:string =""

  ngOnInit(){
    let temp = this.gvs.pickedMovie.path.split("/")
    this.source= ("http://192.168.178.153/api/StaticFiles/"+temp[temp.length-1])
    console.log("video Source"+this.source)




  }
}
