import { Component } from '@angular/core';
import { containers } from '../../shared/containers';

@Component({
  selector: 'app-list-page',
  templateUrl: './list.html',
})
export class List {
  protected readonly containers = containers;
}
