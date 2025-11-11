import { Component } from '@angular/core';
import { GlobalVarServiceService } from '../global-var-service.service';

import { Title } from '../title';
@Component({
  selector: 'app-search',
  standalone: true,
  imports: [],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent {
  constructor(private gvs:GlobalVarServiceService){}

  results:Title[] = this.gvs.searchResult;



}
