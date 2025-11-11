import { Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
import { VideoPlayerComponent } from './video-player/video-player.component';
import { SearchComponent } from './search/search.component';

export const routes: Routes = [
  {path:'',component:MainComponent}

  ,{path:'search',component:SearchComponent}
  ,{path:'videoPlayer',component:VideoPlayerComponent}
];
