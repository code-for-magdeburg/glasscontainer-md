import { Component, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';
import { MarkerService } from '../../services/marker';

@Component({
  selector: 'app-map-page',
  templateUrl: './map.html',
  styleUrl: './map.scss',
})
export class MapPage {
  private readonly markerService = inject(MarkerService);
  private readonly mapElement = viewChild.required<ElementRef<HTMLElement>>('map');

  constructor() {
    // Leaflet needs a real DOM, so it is only loaded in the browser (not during prerendering).
    afterNextRender(() => this.initMap());
  }

  private async initMap(): Promise<void> {
    // Leaflet is CommonJS: its API is the module's default export.
    const { default: L } = await import('leaflet');

    L.Marker.prototype.options.icon = L.icon({
      iconRetinaUrl: 'assets/marker-icon-2x.png',
      iconUrl: 'assets/marker-icon.png',
      shadowUrl: 'assets/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      tooltipAnchor: [16, -28],
    });

    const map = L.map(this.mapElement().nativeElement, {
      center: [52.12773, 11.62916],
      zoom: 14,
    });

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      minZoom: 11,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    await this.markerService.addRecyclingMarkers(L, map);
  }
}
