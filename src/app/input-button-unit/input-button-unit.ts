import {Component, signal} from '@angular/core';

@Component({
  selector: 'app-input-button-unit',
  imports: [],
  template: `
    <p>
      input-button-unit works!
      The item title is: {{ title() }}
    </p>
    <input [value]="title()" (keyup)="changeTitle(getInputValue($event))"/>

    <br/>
    <input #inputRef [value]="title()" (keyup.enter)="changeTitle(inputRef.value)"/>
    <button (click)="changeTitle(inputRef.value)">Save</button>
  `,
  styleUrl: './input-button-unit.scss',
})
export class InputButtonUnit {
  protected readonly title = signal('Learn about components');

  changeTitle(newtitle: string) {
    this.title.set(newtitle);
  }

  alert() {
    alert("Hello")
  }

  getInputValue(event: Event) {
    // Necessaire car changeTitle($event.target.value) peut ne pas fonctionner si $event.target n'est pas forcement un element avec une value
    // Il faudrait en théorie caster $event.target en HTMLInputElement
    // ex: ($event.target as HTMLInputElement).value
    return (event.target as HTMLInputElement).value;
  }

}
