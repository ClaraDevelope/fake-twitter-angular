import { Component, EventEmitter, Output } from '@angular/core';
import { Tweet } from '../../../models/tweet';
@Component({
  selector: 'app-create-tweet',
  imports: [],
  templateUrl: './create-tweet.component.html',
  styleUrl: './create-tweet.component.scss'
})
export class CreateTweetComponent {
@Output() public createTweet: EventEmitter<Tweet> = new EventEmitter<Tweet>();

  public create(textarea: HTMLTextAreaElement): void {
    this.createTweet.emit(
    {
      user: 'clara_dev', 
      content: textarea.value, 
      date: new Date(), 
      isLiked: false
    },
  );
    console.log(textarea.value);
    textarea.value = '';
  }

}
