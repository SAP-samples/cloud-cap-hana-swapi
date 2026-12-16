// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './..';
import * as _star_wars from './../star/wars';
import * as __ from './../_';

export default class {
}

// enum
export const ShowTypeValue_show_type: {
  LIVE_ACTION_SERIES: "LIVE_ACTION_SERIES",
  ANIMATED_SERIES: "ANIMATED_SERIES",
  ANIMATED_FILM: "ANIMATED_FILM",
  ANTHOLOGY: "ANTHOLOGY",
}
export type ShowTypeValue_show_type = "LIVE_ACTION_SERIES" | "ANIMATED_SERIES" | "ANIMATED_FILM" | "ANTHOLOGY"

// entity 'Show'
export declare function _ShowAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    title?: string | null
    show_type?: _star_wars.Show_show_type | null
    seasons?: number | null
    episode_count?: number | null
    network?: string | null
    director?: string | null
    producer?: string | null
    release_date?: __.CdsDate | null
    characters?: __.Composition.of.many<Show2People_>
    episodes?: __.Composition.of.many<Episode_>
  } & InstanceType<TBase>
    show_type: typeof _star_wars.Show_show_type;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show>;
    readonly elements: __.ElementsOf<Show>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show extends _ShowAspect(__.Entity) {
  static drafts: __.DraftOf<Show>
}
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show_ extends Array<Show> {
  static drafts: __.DraftsOf<Show>
  $count?: number
}

// entity 'Episode'
export declare function _EpisodeAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    show?: __.Association.to<Show> | null
    show_ID?: string | null
    title?: string | null
    season_number?: number | null
    episode_number?: number | null
    air_date?: __.CdsDate | null
    director?: string | null
    writer?: string | null
    runtime?: number | null
    timeline?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode>;
    readonly elements: __.ElementsOf<Episode>;
    readonly actions: globalThis.Record<never, never>;
};
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episode extends _EpisodeAspect(__.Entity) {
  static drafts: __.DraftOf<Episode>
}
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episode_ extends Array<Episode> {
  static drafts: __.DraftsOf<Episode>
  $count?: number
}

// entity 'People'
export declare function _PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    height?: _star_wars.IntegerLikeString | null
    mass?: _star_wars.NumericString | null
    hair_color?: string | null
    skin_color?: string | null
    eye_color?: string | null
    birth_year?: _star_wars.YearString | null
    gender?: string | null
    scoundrel?: boolean | null
    homeworld?: __.Association.to<Planet> | null
    homeworld_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<People>;
    readonly elements: __.ElementsOf<People>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class People extends _PeopleAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class People_ extends Array<People> {
  $count?: number
}

// entity 'Planet'
export declare function _PlanetAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    diameter?: _star_wars.IntegerLikeString | null
    rotation_period?: _star_wars.IntegerLikeString | null
    orbital_period?: _star_wars.IntegerLikeString | null
    gravity?: string | null
    population?: _star_wars.IntegerLikeString | null
    climate?: string | null
    terrain?: string | null
    surface_water?: _star_wars.IntegerLikeString | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Planet>;
    readonly elements: __.ElementsOf<Planet>;
    readonly actions: globalThis.Record<never, never>;
};
export class Planet extends _PlanetAspect(__.Entity) {
}
export class Planet_ extends Array<Planet> {
  $count?: number
}

// entity 'Species'
export declare function _SpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    classification?: string | null
    designation?: string | null
    average_height?: _star_wars.IntegerLikeString | null
    average_lifespan?: _star_wars.IntegerLikeString | null
    hair_colors?: string | null
    skin_colors?: string | null
    eye_colors?: string | null
    homeworld?: __.Association.to<Planet> | null
    homeworld_ID?: string | null
    language?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Species>;
    readonly elements: __.ElementsOf<Species>;
    readonly actions: globalThis.Record<never, never>;
};
export class Species extends _SpeciesAspect(__.Entity) {
}
export class Species_ extends Array<Species> {
  $count?: number
}

// entity 'Starship'
export declare function _StarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    model?: string | null
    starship_class?: string | null
    manufacturer?: string | null
    cost_in_credits?: _star_wars.IntegerLikeString | null
    length?: _star_wars.NumericString | null
    crew?: _star_wars.IntegerLikeString | null
    passengers?: _star_wars.IntegerLikeString | null
    max_atmosphering_speed?: _star_wars.IntegerLikeString | null
    hyperdrive_rating?: _star_wars.NumericString | null
    MGLT?: _star_wars.IntegerLikeString | null
    cargo_capacity?: _star_wars.IntegerLikeString | null
    consumables?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Starship>;
    readonly elements: __.ElementsOf<Starship>;
    readonly actions: globalThis.Record<never, never>;
};
export class Starship extends _StarshipAspect(__.Entity) {
}
export class Starship_ extends Array<Starship> {
  $count?: number
}

// entity 'Vehicle'
export declare function _VehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    model?: string | null
    vehicle_class?: string | null
    manufacturer?: string | null
    cost_in_credits?: _star_wars.IntegerLikeString | null
    length?: _star_wars.NumericString | null
    crew?: _star_wars.IntegerLikeString | null
    passengers?: _star_wars.IntegerLikeString | null
    max_atmosphering_speed?: _star_wars.IntegerLikeString | null
    cargo_capacity?: _star_wars.IntegerLikeString | null
    consumables?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Vehicle>;
    readonly elements: __.ElementsOf<Vehicle>;
    readonly actions: globalThis.Record<never, never>;
};
export class Vehicle extends _VehicleAspect(__.Entity) {
}
export class Vehicles extends Array<Vehicle> {
  $count?: number
}

// entity 'Vehicle'
export declare function _VehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    name?: string | null
    model?: string | null
    vehicle_class?: string | null
    manufacturer?: string | null
    cost_in_credits?: _star_wars.IntegerLikeString | null
    length?: _star_wars.NumericString | null
    crew?: _star_wars.IntegerLikeString | null
    passengers?: _star_wars.IntegerLikeString | null
    max_atmosphering_speed?: _star_wars.IntegerLikeString | null
    cargo_capacity?: _star_wars.IntegerLikeString | null
    consumables?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Vehicle>;
    readonly elements: __.ElementsOf<Vehicle>;
    readonly actions: globalThis.Record<never, never>;
};
export class Vehicle extends _VehicleAspect(__.Entity) {
}
export class Vehicle_ extends Array<Vehicle> {
  $count?: number
}

// entity 'Show2People'
export declare function _Show2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    show?: __.Association.to<Show> | null
    show_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2People>;
    readonly elements: __.ElementsOf<Show2People>;
    readonly actions: globalThis.Record<never, never>;
};
export class Show2People extends _Show2PeopleAspect(__.Entity) {
  static drafts: __.DraftOf<Show2People>
}
export class Show2People_ extends Array<Show2People> {
  static drafts: __.DraftsOf<Show2People>
  $count?: number
}

// entity 'Show2Planet'
export declare function _Show2PlanetAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    show_ID?: __.Key<string>
    planet_ID?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2Planet>;
    readonly elements: __.ElementsOf<Show2Planet>;
    readonly actions: globalThis.Record<never, never>;
};
export class Show2Planet extends _Show2PlanetAspect(__.Entity) {
}
export class Show2Planets extends Array<Show2Planet> {
  $count?: number
}

// entity 'Show2Starship'
export declare function _Show2StarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    show_ID?: __.Key<string>
    starship_ID?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2Starship>;
    readonly elements: __.ElementsOf<Show2Starship>;
    readonly actions: globalThis.Record<never, never>;
};
export class Show2Starship extends _Show2StarshipAspect(__.Entity) {
}
export class Show2Starships extends Array<Show2Starship> {
  $count?: number
}

// entity 'Show2Species'
export declare function _Show2SpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    show_ID?: __.Key<string>
    specie_ID?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2Species>;
    readonly elements: __.ElementsOf<Show2Species>;
    readonly actions: globalThis.Record<never, never>;
};
export class Show2Species extends _Show2SpeciesAspect(__.Entity) {
}
export class Show2Species_ extends Array<Show2Species> {
  $count?: number
}

// entity 'Show2Vehicle'
export declare function _Show2VehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    show_ID?: __.Key<string>
    vehicle_ID?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2Vehicle>;
    readonly elements: __.ElementsOf<Show2Vehicle>;
    readonly actions: globalThis.Record<never, never>;
};
export class Show2Vehicle extends _Show2VehicleAspect(__.Entity) {
}
export class Show2Vehicles extends Array<Show2Vehicle> {
  $count?: number
}

// entity 'Media'
export declare function _MediaAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    title?: string | null
    media_type?: string | null
    director?: string | null
    producer?: string | null
    release_date?: __.CdsDate | null
    episode_id?: _star_wars.Media_episode_id | null
    opening_crawl?: string | null
    show_type?: string | null
    seasons?: number | null
    episode_count?: number | null
    network?: string | null
    edit_url?: string | null
  } & InstanceType<TBase>
    episode_id: typeof _star_wars.Media_episode_id;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Media>;
    readonly elements: __.ElementsOf<Media>;
    readonly actions: globalThis.Record<never, never>;
};
export class Media extends _MediaAspect(__.Entity) {
}
export class Media_ extends Array<Media> {
  $count?: number
}

// entity 'MediaCharacter'
export declare function _MediaCharacterAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_ID?: __.Key<string>
    media_type?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaCharacter>;
    readonly elements: __.ElementsOf<MediaCharacter>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaCharacter extends _MediaCharacterAspect(__.Entity) {
}
export class MediaCharacters extends Array<MediaCharacter> {
  $count?: number
}

// entity 'MediaPlanet'
export declare function _MediaPlanetAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_ID?: __.Key<string>
    media_type?: string | null
    planet?: __.Association.to<Planet> | null
    planet_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaPlanet>;
    readonly elements: __.ElementsOf<MediaPlanet>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaPlanet extends _MediaPlanetAspect(__.Entity) {
}
export class MediaPlanets extends Array<MediaPlanet> {
  $count?: number
}

// entity 'MediaSpecies'
export declare function _MediaSpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_ID?: __.Key<string>
    media_type?: string | null
    specie?: __.Association.to<Species> | null
    specie_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaSpecies>;
    readonly elements: __.ElementsOf<MediaSpecies>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaSpecies extends _MediaSpeciesAspect(__.Entity) {
}
export class MediaSpecies_ extends Array<MediaSpecies> {
  $count?: number
}

// entity 'MediaStarship'
export declare function _MediaStarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_ID?: __.Key<string>
    media_type?: string | null
    starship?: __.Association.to<Starship> | null
    starship_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaStarship>;
    readonly elements: __.ElementsOf<MediaStarship>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaStarship extends _MediaStarshipAspect(__.Entity) {
}
export class MediaStarships extends Array<MediaStarship> {
  $count?: number
}

// entity 'MediaVehicle'
export declare function _MediaVehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_ID?: __.Key<string>
    media_type?: string | null
    vehicle?: __.Association.to<Vehicle> | null
    vehicle_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaVehicle>;
    readonly elements: __.ElementsOf<MediaVehicle>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaVehicle extends _MediaVehicleAspect(__.Entity) {
}
export class MediaVehicles extends Array<MediaVehicle> {
  $count?: number
}

// entity 'MediaTypeValue'
export declare function _MediaTypeValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    media_type?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<MediaTypeValue>;
    readonly elements: __.ElementsOf<MediaTypeValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class MediaTypeValue extends _MediaTypeValueAspect(__.Entity) {
}
export class MediaTypeValues extends Array<MediaTypeValue> {
  $count?: number
}

// entity 'ShowTypeValue'
export declare function _ShowTypeValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    show_type?: __.Key<ShowTypeValue_show_type>
  } & InstanceType<TBase>
    show_type: typeof ShowTypeValue_show_type;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<ShowTypeValue>;
    readonly elements: __.ElementsOf<ShowTypeValue>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class ShowTypeValue extends _ShowTypeValueAspect(__.Entity) {
}
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class ShowTypeValues extends Array<ShowTypeValue> {
  $count?: number
}

// entity 'NetworkValue'
export declare function _NetworkValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    network?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<NetworkValue>;
    readonly elements: __.ElementsOf<NetworkValue>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class NetworkValue extends _NetworkValueAspect(__.Entity) {
}
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class NetworkValues extends Array<NetworkValue> {
  $count?: number
}
