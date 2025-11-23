import { Component } from '@angular/core';

@Component({
  selector: 'app-input-button-unit',
  imports: [],
  template: `
    <p>
      input-button-unit works!
      The item title is: {{ title }}
    </p>
  `,
  styleUrl: './input-button-unit.scss',
})
export class InputButtonUnit {
  title = 'Learn about components';
}
