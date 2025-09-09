import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Person } from './Person';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('my-angular-app');
  protected readonly title1 = 'my-angular-app';
  protected readonly person : Person = new Person('Ori', 30,"dada@gmail.com","113433");
  isRounded: boolean = false;
  

  changeColor(){
    const text1 = document.getElementById('text');
    this.isRounded = !this.isRounded;
    if(text1){
      text1.style.color == 'red' ? text1.style.color = 'blue' : text1.style.color = 'red';
    }
    
  }
}



