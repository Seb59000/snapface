import { Component } from '@angular/core';
import { FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-landing-page',
  imports: [
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.scss',
})
export class LandingPage {
  userEmail: string = 'yoyoyo@yoyo.com';
  userName: string = 'azerty';
  constructor(private router: Router) { }

  onContinue() {
    this.router.navigateByUrl('facesnaps');
  }
  onSubmitForm(form: NgForm) {
    console.log(form.value.userEmail);
    console.log(form.value.username);
  }
}
