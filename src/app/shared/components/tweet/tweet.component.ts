import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, Output } from '@angular/core';
import { TweetHoverDirective } from '../../directives/tweetHover.directive';

@Component({
  selector: 'app-tweet',
  imports: [CommonModule, TweetHoverDirective],
  templateUrl: './tweet.component.html',
  styleUrl: './tweet.component.scss'
})
export class TweetComponent {
  @Input() public content? : string ='';
  @Input() public user? : string ='';
  @Input() public date? : Date = new Date();
  @Input() public isLiked? : boolean = false;
  @Output() public isLikeChange: EventEmitter<boolean> = new EventEmitter<boolean>();

  public toggleLike(){
    this.isLiked = !this.isLiked;
    this.isLikeChange.emit(this.isLiked);
  }
}
