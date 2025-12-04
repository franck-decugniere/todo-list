This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.10.

# TodoList
[Tutorial Link](https://ng-girls.gitbook.io/todo-list-tutorial/workshop-todo-list/)

# Note Taking

## Prerequisites
- NodeJS
- NPM (install, uninstall and update Javascript packages)
- NPX (execute Javascript packages without installing them)
- [Angular CLI](https://cli.angular.io/)

## Create Angular Project
Create Angular project

```bash
npx @angular/cli@latest new todo-list
```

or 
```bash
npm install -g @angular/cli
ng new todo-list
```

## Angular CLI commands
```bash
# Local dev server
ng serve

# Build project
ng build

# Unit test
ng test

# E2E test
ng e2e

# Generate help
ng generate --help

# Create new component
ng g c input-button-unit

```


## Root Component
```js
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app';

bootstrapApplication(AppComponent, appConfig)
.catch((err) => console.error(err));
```
Bootstrap the root component `AppComponent` to a renderer  
Standalone component (Angular 15 - `standalone: true`)  -> no need for @NgModules

## Component

![Component](doc/component.png)

## Data Binding
- Interpolation (Controller -> Template) - `{{ expression }}`   
```html
<h3>Current customer: {{ currentCustomer }}</h3>
```

- Property Binding (Controller -> Template) - `[property]="expression"`
```html
<!-- Bind the src property on the img element's DOM object -->
<img alt="item" [src]="itemImageUrl">
<!-- Bind the value property on the input element's DOM object -->
<input [value]="title()">
```
 
- Event Binding (Template -> Controller) - `(event)="expression()"`
```html
<input type="text" (keyup)="updateField($event)" />
```
- Attribute Binding
```html
```
- Class and Style Binding
```html
```
- 2-way data binding (Template <-> Controller) - `[(ngModel)]="expression"`
```html
<input [(ngModel)]="currentItem.name" id="example-ngModel">
```
 
