import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TwitterComponent } from "./twitter/twitter.component";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TwitterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'fake-twitter';
}
