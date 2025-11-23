import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-input-button-unit',
  imports: [],
  template: `
    <p>
      input-button-unit works!
      The item title is: {{ title() }}
    </p>
    <input [value]="title()"/>
    <button>Save</button>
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
}
