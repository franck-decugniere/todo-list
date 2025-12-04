import {Component, signal} from '@angular/core';
import {RouterOutlet} from '@angular/router';
import {InputButtonUnit} from './input-button-unit/input-button-unit';

/**
 * The root component of the application.
 * This is the main component that holds all other components.
 */
@Component({
  selector: 'app-root',
  /**
   * Indicates that this component is a standalone component.
   * Standalone components don't need to be declared in an NgModule and manage their own dependencies.
   */
  standalone: true,
  /**
   * Specifies the dependencies for this standalone component.
   * `RouterOutlet` is used for routing, and `InputButtonUnit` is a custom component being used in the template.
   */
  imports: [RouterOutlet, InputButtonUnit],
  template: `
    <h1>
      Welcome to {{ title() }} !
    </h1>
    <app-input-button-unit></app-input-button-unit>
    <ul>
      @for(todoItem of todoList(); track todoItem.title) {
        <li>
          @if($index%2==0) {
            - {{ todoItem.title}}
          } @else {
            + {{ todoItem.title}}
          }
        </li>
      }
    </ul>
  `,
  styleUrl: './app.scss'
})
export class AppComponent {
  /**
   * The title of the application, managed as an Angular Signal.
   * Signals are a new way to manage state in Angular that provides fine-grained reactivity.
   * The value is accessed in the template by calling it like a function: `title()`.
   * `protected` makes it accessible within the component and its subclasses.
   * `readonly` ensures the signal itself cannot be reassigned to a different signal.
   */
  protected readonly title = signal('todo-list');

  protected todoList = signal([
    {title: 'install NodeJS'},
    {title: 'install Angular CLI'},
    {title: 'create new app'},
    {title: 'serve app'},
    {title: 'develop app'},
    {title: 'deploy app'},
  ])
}
