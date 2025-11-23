import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-input-button-unit',
  imports: [],
  template: `
    <p>
      input-button-unit works!
      The item title is: {{ title() }}
    </p>
    <input [value]="title()"
           (keyup.enter)="changeTitle(getInputValue($event))"/>
    <button (click)="changeTitle('button clicked')">Save</button>
    <br/>
    <input #input2 [value]="title()">
    <button (click)="changeTitle(input2.value)">Save</button>
  `,
  styleUrl: './input-button-unit.scss',
})
export class InputButtonUnit {
  protected readonly title = signal('Learn about components');

  constructor() {
    this.changeTitle('Learn about signals');
    setTimeout(() => {
      this.changeTitle('This is not the title you are looking for');
    }, 1000);
  }

  changeTitle(newtitle: string) {
    this.title.set(newtitle);
  }

  getInputValue(event: Event) {
    return (event.target as HTMLInputElement).value;
  }
}
