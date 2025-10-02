import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Tweet } from '../models/tweet';
import { TweetComponent } from "../shared/components/tweet/tweet.component";
import { CreateTweetComponent } from "../shared/components/create-tweet/create-tweet.component";

const TWEETS_LIST_KEY = 'TWEETS-LIST';
@Component({
  selector: 'app-twitter',
  imports: [CommonModule, TweetComponent, CreateTweetComponent],
  templateUrl: './twitter.component.html',
  styleUrls: ['./twitter.component.scss']
})
export class TwitterComponent {
  public tweets: Tweet[] = [];
  
  ngOnInit(){
    const tweets = window.localStorage.getItem(TWEETS_LIST_KEY);
    if(tweets){
      this.tweets = JSON.parse(tweets);
    }
  }

  public addTweet(tweet: Tweet){
    this.tweets.unshift(tweet);
    window.localStorage.setItem(TWEETS_LIST_KEY, JSON.stringify(this.tweets));
  }

  public persistTweets(){
    window.localStorage.setItem(TWEETS_LIST_KEY, JSON.stringify(this.tweets));
  }

}



// public tweets : Tweet[] =[
//   { user: 'clara_dev', content: 'Probando mi #FakeTwitter en Angular 💙', date: new Date('2025-09-29T17:45:00Z'), isLiked: false },
//   { user: 'eco_coder', content: 'CSS es amor, CSS es guerra. ¿Grid o Flex hoy?', date: new Date('2025-09-29T16:10:00Z'), isLiked: false },
//   { user: 'frontend_mx', content: 'Hoy tipé bien un @Output() y todo compila 🎯', date: new Date('2025-09-29T14:32:00Z'), isLiked: false },
//   { user: 'java_novato', content: 'Tabs vs spaces… otra vez 🤓', date: new Date('2025-09-28T20:05:00Z'), isLiked: false },
//   { user: 'ux_minimal', content: 'Dark mode siempre. No acepto debates 🖤', date: new Date('2025-09-28T18:21:00Z'), isLiked: false },
//   { user: 'deploy_girl', content: 'Deploy hecho. Ahora a cruzar dedos 🤞', date: new Date('2025-09-28T11:00:00Z'), isLiked: false },
//   { user: 'bug_hunter', content: 'Encontré el bug: era un import a node_modules 😅', date: new Date('2025-09-27T22:47:00Z'), isLiked: false },
//   { user: 'ts_fan', content: 'TypeScript > JavaScript para proyectos grandes.', date: new Date('2025-09-27T19:15:00Z'), isLiked: false },
//   { user: 'pwa_builder', content: 'Se viene feature de notificaciones push 🔔', date: new Date('2025-09-27T10:12:00Z'), isLiked: false },
//   { user: 'daily_dev', content: 'Café, refactor y a por el lunes ☕', date: new Date('2025-09-26T08:30:00Z'), isLiked: false }
// ]