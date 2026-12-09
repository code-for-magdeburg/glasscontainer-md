import { Injectable } from '@angular/core';
import { ContainerProperties } from '../shared/models/container';

@Injectable({ providedIn: 'root' })
export class PopupService {
  /** Builds the popup content as DOM nodes, so data from the GeoJSON is never parsed as HTML. */
  makeRecyclingPopup(properties: ContainerProperties): HTMLElement {
    const popup = document.createElement('div');
    const title = document.createElement('strong');
    title.textContent = 'Glascontainer';
    const street = document.createElement('div');
    street.textContent = properties.street;
    popup.append(title, street);
    return popup;
  }
}
