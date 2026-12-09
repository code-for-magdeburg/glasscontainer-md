import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import type * as Leaflet from 'leaflet';
import { ContainerCollection } from '../shared/models/container';
import { PopupService } from './popup';

@Injectable({ providedIn: 'root' })
export class MarkerService {
  private readonly http = inject(HttpClient);
  private readonly popupService = inject(PopupService);

  async addRecyclingMarkers(L: typeof Leaflet, map: Leaflet.Map): Promise<void> {
    const collection = await firstValueFrom(
      this.http.get<ContainerCollection>('container.geojson'),
    );

    for (const feature of collection.features) {
      const [lon, lat] = feature.geometry.coordinates;
      L.marker([lat, lon])
        .bindPopup(this.popupService.makeRecyclingPopup(feature.properties))
        .bindTooltip(feature.properties.street)
        .addTo(map);
    }
  }
}
