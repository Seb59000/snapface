import { Component, OnInit } from '@angular/core';
import { FaceSnapComponent } from './face-snap/face-snap';
import { FaceSnapModel } from './models/face-snap';

@Component({
  selector: 'app-root',
  imports: [FaceSnapComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements OnInit {
  mySnap!: FaceSnapModel;

  ngOnInit() {
    this.mySnap = new FaceSnapModel('Archibald', 'Mon meilleur ami depuis tout petit !', 'https://cdn.pixabay.com/photo/2015/05/31/16/03/teddy-bear-792273_1280.jpg', new Date(), 0);
  }
}
