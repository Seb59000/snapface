import { Component, OnInit } from '@angular/core';
import { Header } from './header/header';
import { RouterOutlet } from '@angular/router';
import { filter, interval, map, Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [
    AsyncPipe,
    Header,
    RouterOutlet
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  interval$!: Observable<string>;

  ngOnInit() {
    /* this.interval$ = interval(1000).pipe(
       filter((value: number) => value % 3 === 0),
       map(value => value % 2 === 0 ?
         `Je suis ${value} et je suis pair` :
         `Je suis ${value} et je suis impair`
       )
     );*/


  }

}
