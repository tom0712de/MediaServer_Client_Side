import { Component } from '@angular/core';
import { FormsModule,  } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import {NgModule} from '@angular/core'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,FormsModule],
  templateUrl: './app.component.html',
//  template: `<p style="color:red;font-size:32px">INLINE TEST WORKS</p>`
  //styleUrls: ['./app.component.css'],
})
export class AppComponent {
  title = 'MediaServer';
}
