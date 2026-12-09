import type { Feature, FeatureCollection, Point } from 'geojson';

export interface Container {
  id: number;
  titel: string;
}

export interface ContainerProperties {
  street: string;
}

export type ContainerCollection = FeatureCollection<Point, ContainerProperties>;
export type ContainerFeature = Feature<Point, ContainerProperties>;
