// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './../..';
import * as __ from './../../_';

export type NumericString = string;
export type IntegerLikeString = string;
export type YearString = string;
// enum
export const Film_episode_id: {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
  VI: 6,
  VII: 7,
  VIII: 8,
  IX: 9,
  X: 10,
  OTHER: 0,
}
export type Film_episode_id = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 0

// enum
export const FilmEpisodeDesc_episode_id: {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
  VI: 6,
  VII: 7,
  VIII: 8,
  IX: 9,
  X: 10,
  OTHER: 0,
}
export type FilmEpisodeDesc_episode_id = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 0

// enum
export const Show_show_type: {
  LIVE_ACTION_SERIES: "LIVE_ACTION_SERIES",
  ANIMATED_SERIES: "ANIMATED_SERIES",
  ANIMATED_FILM: "ANIMATED_FILM",
  ANTHOLOGY: "ANTHOLOGY",
}
export type Show_show_type = "LIVE_ACTION_SERIES" | "ANIMATED_SERIES" | "ANIMATED_FILM" | "ANTHOLOGY"

// enum
export const Media_episode_id: {
  I: 1,
  II: 2,
  III: 3,
  IV: 4,
  V: 5,
  VI: 6,
  VII: 7,
  VIII: 8,
  IX: 9,
  X: 10,
  OTHER: 0,
}
export type Media_episode_id = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 0

// entity 'Film'
export declare function _FilmAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    title?: string | null
    episode_id?: Film_episode_id | null
    opening_crawl?: string | null
    director?: string | null
    producer?: string | null
    release_date?: __.CdsDate | null
    characters?: __.Composition.of.many<Film2People_>
    planets?: __.Composition.of.many<Film2Planets>
    starships?: __.Composition.of.many<Film2Starships>
    vehicles?: __.Composition.of.many<Film2Vehicles>
    species?: __.Composition.of.many<Film2Species_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    episode_id: typeof Film_episode_id;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
/** All Films in the Star Wars Skywalker Saga */
export class Film extends _FilmAspect(__.Entity) {
}
/** All Films in the Star Wars Skywalker Saga */
export class Film_ extends Array<Film> {
  $count?: number
}

// entity 'director'
export declare function _directorAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    director?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<director>;
    readonly elements: __.ElementsOf<director>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Films in the Star Wars Skywalker Saga */
export class director extends _directorAspect(__.Entity) {
}
/** All Films in the Star Wars Skywalker Saga */
export class directors extends Array<director> {
  $count?: number
}

// entity 'producer'
export declare function _producerAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    producer?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<producer>;
    readonly elements: __.ElementsOf<producer>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Films in the Star Wars Skywalker Saga */
export class producer extends _producerAspect(__.Entity) {
}
/** All Films in the Star Wars Skywalker Saga */
export class producers extends Array<producer> {
  $count?: number
}

// entity 'FilmEpisodeDesc'
export declare function _FilmEpisodeDescAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    episode_id?: FilmEpisodeDesc_episode_id | null
    title?: string | null
    episodeIDDesc?: string | null
  } & InstanceType<TBase>
    episode_id: typeof FilmEpisodeDesc_episode_id;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<FilmEpisodeDesc>;
    readonly elements: __.ElementsOf<FilmEpisodeDesc>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Films in the Star Wars Skywalker Saga */
export class FilmEpisodeDesc extends _FilmEpisodeDescAspect(__.Entity) {
}
/** All Films in the Star Wars Skywalker Saga */
export class FilmEpisodeDesc_ extends Array<FilmEpisodeDesc> {
  $count?: number
}

// entity 'Film2People'
export declare function _Film2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film2People>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Film2People extends _Film2PeopleAspect(__.Entity) {
}
export class Film2People_ extends Array<Film2People> {
  $count?: number
}

// entity 'Film2Planet'
export declare function _Film2PlanetAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    planet?: __.Association.to<Planet> | null
    planet_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Planet> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film2Planet>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Film2Planet extends _Film2PlanetAspect(__.Entity) {
}
export class Film2Planets extends Array<Film2Planet> {
  $count?: number
}

// entity 'Film2Starship'
export declare function _Film2StarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    starship?: __.Association.to<Starship> | null
    starship_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Starship> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film2Starship>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Film2Starship extends _Film2StarshipAspect(__.Entity) {
}
export class Film2Starships extends Array<Film2Starship> {
  $count?: number
}

// entity 'Film2Vehicle'
export declare function _Film2VehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    vehicle?: __.Association.to<Vehicle> | null
    vehicle_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Vehicle> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film2Vehicle>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Film2Vehicle extends _Film2VehicleAspect(__.Entity) {
}
export class Film2Vehicles extends Array<Film2Vehicle> {
  $count?: number
}

// entity 'Film2Species'
export declare function _Film2SpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    specie?: __.Association.to<Species> | null
    specie_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Species> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Film2Species>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Film2Species extends _Film2SpeciesAspect(__.Entity) {
}
export class Film2Species_ extends Array<Film2Species> {
  $count?: number
}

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
    show_type?: Show_show_type | null
    seasons?: number | null
    episode_count?: number | null
    network?: string | null
    director?: string | null
    producer?: string | null
    release_date?: __.CdsDate | null
    characters?: __.Composition.of.many<Show2People_>
    episodes?: __.Composition.of.many<Episode_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    show_type: typeof Show_show_type;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Show>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show extends _ShowAspect(__.Entity) {
}
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show_ extends Array<Show> {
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
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show2People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Show2People>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Show2People extends _Show2PeopleAspect(__.Entity) {
}
export class Show2People_ extends Array<Show2People> {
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
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episode extends _EpisodeAspect(__.Entity) {
}
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episode_ extends Array<Episode> {
  $count?: number
}

// entity 'Episode2People'
export declare function _Episode2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    episode?: __.Association.to<Episode> | null
    episode_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode2People>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Episode2People extends _Episode2PeopleAspect(__.Entity) {
}
export class Episode2People_ extends Array<Episode2People> {
  $count?: number
}

// entity 'Episode2Planet'
export declare function _Episode2PlanetAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    episode?: __.Association.to<Episode> | null
    episode_ID?: string | null
    planet?: __.Association.to<Planet> | null
    planet_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Planet> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode2Planet>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Episode2Planet extends _Episode2PlanetAspect(__.Entity) {
}
export class Episode2Planets extends Array<Episode2Planet> {
  $count?: number
}

// entity 'Episode2Starship'
export declare function _Episode2StarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    episode?: __.Association.to<Episode> | null
    episode_ID?: string | null
    starship?: __.Association.to<Starship> | null
    starship_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Starship> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode2Starship>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Episode2Starship extends _Episode2StarshipAspect(__.Entity) {
}
export class Episode2Starships extends Array<Episode2Starship> {
  $count?: number
}

// entity 'Episode2Vehicle'
export declare function _Episode2VehicleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    episode?: __.Association.to<Episode> | null
    episode_ID?: string | null
    vehicle?: __.Association.to<Vehicle> | null
    vehicle_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Vehicle> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode2Vehicle>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Episode2Vehicle extends _Episode2VehicleAspect(__.Entity) {
}
export class Episode2Vehicles extends Array<Episode2Vehicle> {
  $count?: number
}

// entity 'Episode2Species'
export declare function _Episode2SpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    createdAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    createdBy?: _.User | null
    modifiedAt?: __.CdsTimestamp | null
    /** Canonical user ID */
    modifiedBy?: _.User | null
    episode?: __.Association.to<Episode> | null
    episode_ID?: string | null
    specie?: __.Association.to<Species> | null
    specie_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Species> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Episode2Species>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Episode2Species extends _Episode2SpeciesAspect(__.Entity) {
}
export class Episode2Species_ extends Array<Episode2Species> {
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

// entity 'CloneWarsChronologicalOrder'
export declare function _CloneWarsChronologicalOrderAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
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
    chronological_order?: number | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<CloneWarsChronologicalOrder>;
    readonly elements: __.ElementsOf<CloneWarsChronologicalOrder>;
    readonly actions: globalThis.Record<never, never>;
};
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class CloneWarsChronologicalOrder extends _CloneWarsChronologicalOrderAspect(__.Entity) {
}
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class CloneWarsChronologicalOrder_ extends Array<CloneWarsChronologicalOrder> {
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
    episode_id?: Media_episode_id | null
    opening_crawl?: string | null
    show_type?: string | null
    seasons?: number | null
    episode_count?: number | null
    network?: string | null
  } & InstanceType<TBase>
    episode_id: typeof Media_episode_id;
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
    height?: IntegerLikeString | null
    mass?: NumericString | null
    /** Person's Hair Color */
    hair_color?: string | null
    skin_color?: string | null
    eye_color?: string | null
    birth_year?: YearString | null
    gender?: string | null
    scoundrel?: boolean | null
    homeworld?: __.Association.to<Planet> | null
    homeworld_ID?: string | null
    films?: __.Composition.of.many<Film2People_>
    species?: __.Composition.of.many<Species2People_>
    vehicles?: __.Composition.of.many<Vehicle2Pilot_>
    starships?: __.Composition.of.many<Starship2Pilot_>
    shows?: __.Composition.of.many<Show2People_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<People>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class People extends _PeopleAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class People_ extends Array<People> {
  $count?: number
}

// entity 'peopleCount'
export declare function _peopleCountAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    people_count?: number | null
    name?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<peopleCount>;
    readonly elements: __.ElementsOf<peopleCount>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class peopleCount extends _peopleCountAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class peopleCount_ extends Array<peopleCount> {
  $count?: number
}

// entity 'gender'
export declare function _genderAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    gender?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<gender>;
    readonly elements: __.ElementsOf<gender>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class gender extends _genderAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class genders extends Array<gender> {
  $count?: number
}

// entity 'hairColor'
export declare function _hairColorAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    hair_color?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<hairColor>;
    readonly elements: __.ElementsOf<hairColor>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class hairColor extends _hairColorAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class hairColors extends Array<hairColor> {
  $count?: number
}

// entity 'eyeColor'
export declare function _eyeColorAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    eye_color?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<eyeColor>;
    readonly elements: __.ElementsOf<eyeColor>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class eyeColor extends _eyeColorAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class eyeColors extends Array<eyeColor> {
  $count?: number
}

// entity 'skinColor'
export declare function _skinColorAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    skin_color?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<skinColor>;
    readonly elements: __.ElementsOf<skinColor>;
    readonly actions: globalThis.Record<never, never>;
};
/** All People and Aliens in Star Wars */
export class skinColor extends _skinColorAspect(__.Entity) {
}
/** All People and Aliens in Star Wars */
export class skinColors extends Array<skinColor> {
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
    diameter?: IntegerLikeString | null
    rotation_period?: IntegerLikeString | null
    orbital_period?: IntegerLikeString | null
    gravity?: string | null
    population?: IntegerLikeString | null
    climate?: string | null
    terrain?: string | null
    surface_water?: IntegerLikeString | null
    films?: __.Composition.of.many<Film2Planets>
    residents?: __.Composition.of.many<Planet2People_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Planet> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Planet>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Planet extends _PlanetAspect(__.Entity) {
}
export class Planet_ extends Array<Planet> {
  $count?: number
}

// entity 'Planet2People'
export declare function _Planet2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    planet?: __.Association.to<Planet> | null
    planet_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Planet2People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Planet2People>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Planet2People extends _Planet2PeopleAspect(__.Entity) {
}
export class Planet2People_ extends Array<Planet2People> {
  $count?: number
}

// entity 'climateValue'
export declare function _climateValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    climate?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<climateValue>;
    readonly elements: __.ElementsOf<climateValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class climateValue extends _climateValueAspect(__.Entity) {
}
export class climateValues extends Array<climateValue> {
  $count?: number
}

// entity 'terrainValue'
export declare function _terrainValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    terrain?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<terrainValue>;
    readonly elements: __.ElementsOf<terrainValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class terrainValue extends _terrainValueAspect(__.Entity) {
}
export class terrainValues extends Array<terrainValue> {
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
    average_height?: IntegerLikeString | null
    average_lifespan?: IntegerLikeString | null
    hair_colors?: string | null
    skin_colors?: string | null
    eye_colors?: string | null
    homeworld?: __.Association.to<Planet> | null
    homeworld_ID?: string | null
    language?: string | null
    people?: __.Composition.of.many<Species2People_>
    films?: __.Composition.of.many<Film2Species_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Species> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Species>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Species extends _SpeciesAspect(__.Entity) {
}
export class Species_ extends Array<Species> {
  $count?: number
}

// entity 'classificationValue'
export declare function _classificationValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    classification?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<classificationValue>;
    readonly elements: __.ElementsOf<classificationValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class classificationValue extends _classificationValueAspect(__.Entity) {
}
export class classificationValues extends Array<classificationValue> {
  $count?: number
}

// entity 'designationValue'
export declare function _designationValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    designation?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<designationValue>;
    readonly elements: __.ElementsOf<designationValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class designationValue extends _designationValueAspect(__.Entity) {
}
export class designationValues extends Array<designationValue> {
  $count?: number
}

// entity 'hairColorValue'
export declare function _hairColorValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    hair_colors?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<hairColorValue>;
    readonly elements: __.ElementsOf<hairColorValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class hairColorValue extends _hairColorValueAspect(__.Entity) {
}
export class hairColorValues extends Array<hairColorValue> {
  $count?: number
}

// entity 'skinColorValue'
export declare function _skinColorValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    skin_colors?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<skinColorValue>;
    readonly elements: __.ElementsOf<skinColorValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class skinColorValue extends _skinColorValueAspect(__.Entity) {
}
export class skinColorValues extends Array<skinColorValue> {
  $count?: number
}

// entity 'languageValue'
export declare function _languageValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    language?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<languageValue>;
    readonly elements: __.ElementsOf<languageValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class languageValue extends _languageValueAspect(__.Entity) {
}
export class languageValues extends Array<languageValue> {
  $count?: number
}

// entity 'eyeColorValue'
export declare function _eyeColorValueAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    eye_colors?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<eyeColorValue>;
    readonly elements: __.ElementsOf<eyeColorValue>;
    readonly actions: globalThis.Record<never, never>;
};
export class eyeColorValue extends _eyeColorValueAspect(__.Entity) {
}
export class eyeColorValues extends Array<eyeColorValue> {
  $count?: number
}

// entity 'Species2People'
export declare function _Species2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    species?: __.Association.to<Species> | null
    species_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Species2People> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Species2People>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Species2People extends _Species2PeopleAspect(__.Entity) {
}
export class Species2People_ extends Array<Species2People> {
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
    cost_in_credits?: IntegerLikeString | null
    length?: NumericString | null
    crew?: IntegerLikeString | null
    passengers?: IntegerLikeString | null
    max_atmosphering_speed?: IntegerLikeString | null
    hyperdrive_rating?: NumericString | null
    MGLT?: IntegerLikeString | null
    cargo_capacity?: IntegerLikeString | null
    consumables?: string | null
    films?: __.Composition.of.many<Film2Starships>
    pilots?: __.Composition.of.many<Starship2Pilot_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Starship> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Starship>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Starship extends _StarshipAspect(__.Entity) {
}
export class Starship_ extends Array<Starship> {
  $count?: number
}

// entity 'ssModel'
export declare function _ssModelAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    model?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<ssModel>;
    readonly elements: __.ElementsOf<ssModel>;
    readonly actions: globalThis.Record<never, never>;
};
export class ssModel extends _ssModelAspect(__.Entity) {
}
export class ssModels extends Array<ssModel> {
  $count?: number
}

// entity 'ssClas'
export declare function _ssClasAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    starship_class?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<ssClas>;
    readonly elements: __.ElementsOf<ssClas>;
    readonly actions: globalThis.Record<never, never>;
};
export class ssClas extends _ssClasAspect(__.Entity) {
}
export class ssClass extends Array<ssClas> {
  $count?: number
}

// entity 'ssManufacturer'
export declare function _ssManufacturerAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    manufacturer?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<ssManufacturer>;
    readonly elements: __.ElementsOf<ssManufacturer>;
    readonly actions: globalThis.Record<never, never>;
};
export class ssManufacturer extends _ssManufacturerAspect(__.Entity) {
}
export class ssManufacturer_ extends Array<ssManufacturer> {
  $count?: number
}

// entity 'Starship2Pilot'
export declare function _Starship2PilotAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    starship?: __.Association.to<Starship> | null
    starship_ID?: string | null
    pilot?: __.Association.to<People> | null
    pilot_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Starship2Pilot> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Starship2Pilot>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Starship2Pilot extends _Starship2PilotAspect(__.Entity) {
}
export class Starship2Pilot_ extends Array<Starship2Pilot> {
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
    cost_in_credits?: IntegerLikeString | null
    length?: NumericString | null
    crew?: IntegerLikeString | null
    passengers?: IntegerLikeString | null
    max_atmosphering_speed?: IntegerLikeString | null
    cargo_capacity?: IntegerLikeString | null
    consumables?: string | null
    films?: __.Composition.of.many<Film2Vehicles>
    pilots?: __.Composition.of.many<Vehicle2Pilot_>
  } & InstanceType<ReturnType<typeof _._cuidAspect<ReturnType<typeof _._managedAspect<TBase>>>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Vehicle> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Vehicle>;
    readonly actions: typeof _.cuid.actions & typeof _.managed.actions & globalThis.Record<never, never>;
};
export class Vehicle extends _VehicleAspect(__.Entity) {
}
export class Vehicles extends Array<Vehicle> {
  $count?: number
}

// entity 'vModel'
export declare function _vModelAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    model?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<vModel>;
    readonly elements: __.ElementsOf<vModel>;
    readonly actions: globalThis.Record<never, never>;
};
export class vModel extends _vModelAspect(__.Entity) {
}
export class vModels extends Array<vModel> {
  $count?: number
}

// entity 'vClas'
export declare function _vClasAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    vehicle_class?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<vClas>;
    readonly elements: __.ElementsOf<vClas>;
    readonly actions: globalThis.Record<never, never>;
};
export class vClas extends _vClasAspect(__.Entity) {
}
export class vClass extends Array<vClas> {
  $count?: number
}

// entity 'vManufacturer'
export declare function _vManufacturerAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    manufacturer?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<vManufacturer>;
    readonly elements: __.ElementsOf<vManufacturer>;
    readonly actions: globalThis.Record<never, never>;
};
export class vManufacturer extends _vManufacturerAspect(__.Entity) {
}
export class vManufacturer_ extends Array<vManufacturer> {
  $count?: number
}

// entity 'Vehicle2Pilot'
export declare function _Vehicle2PilotAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    vehicle?: __.Association.to<Vehicle> | null
    vehicle_ID?: string | null
    pilot?: __.Association.to<People> | null
    pilot_ID?: string | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Vehicle2Pilot> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Vehicle2Pilot>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Vehicle2Pilot extends _Vehicle2PilotAspect(__.Entity) {
}
export class Vehicle2Pilot_ extends Array<Vehicle2Pilot> {
  $count?: number
}
