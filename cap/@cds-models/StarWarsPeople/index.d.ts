// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './..';
import * as _star_wars from './../star/wars';
import * as __ from './../_';

export default class {
  /**
  * Showcase: unbound function — returns the count of characters matching the given gender.
  * No entity binding; runs custom handler logic in people-service.js.
  * HTTP example: GET /odata/v4/StarWarsPeople/countByGender(gender='female')
  */
  static readonly countByGender: typeof countByGender;
}

// enum
export const ChangeView_modification: {
  Create: "create",
  Update: "update",
  Delete: "delete",
}
export type ChangeView_modification = "create" | "update" | "delete"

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
    episode_id?: _star_wars.Film_episode_id | null
    opening_crawl?: string | null
    director?: string | null
    producer?: string | null
    release_date?: __.CdsDate | null
    characters?: __.Composition.of.many<Film2People_>
    planets?: __.Composition.of.many<Film2Planets>
    starships?: __.Composition.of.many<Film2Starships>
    vehicles?: __.Composition.of.many<Film2Vehicles>
    species?: __.Composition.of.many<Film2Species_>
  } & InstanceType<TBase>
    episode_id: typeof _star_wars.Film_episode_id;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film>;
    readonly elements: __.ElementsOf<Film>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Films in the Star Wars Skywalker Saga */
export class Film extends _FilmAspect(__.Entity) {
}
/** All Films in the Star Wars Skywalker Saga */
export class Film_ extends Array<Film> {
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
    films?: __.Composition.of.many<Film2People_>
    species?: __.Composition.of.many<Species2People_>
    vehicles?: __.Composition.of.many<Vehicle2Pilot_>
    starships?: __.Composition.of.many<Starship2Pilot_>
    /**
    * Showcase: virtual element — not persisted, computed in the after-READ handler.
    * Pattern: <name> (<birth_year>) e.g. "Luke Skywalker (19BBY)"
    */
    displayTitle?: string | null
    episodes?: __.Association.to.many<Episode2People_>
    changes?: __.Association.to.many<ChangeView_>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<People>;
    readonly elements: __.ElementsOf<People>;
    readonly actions: {
      rename:  {
        // positional
        /**
* Showcase: bound action — renames this character and emits a People.Changed.v1 event.
* Bound to a single People instance; the entity key is available in req.params[0].
* Handler: people-service.js  →  this.on('rename', 'People', ...)
* HTTP example: POST /odata/v4/StarWarsPeople/People(<ID>)/rename  { "newName": "..." }
* 
* To restrict to authenticated users only, add:  @requires: 'authenticated-user'
* To restrict to a specific role, add:           @requires: 'Editor'
* See: labs/lab-04-auth/README.md (stretch exercise)
*/
(newName: string): People
        // named
        /**
* Showcase: bound action — renames this character and emits a People.Changed.v1 event.
* Bound to a single People instance; the entity key is available in req.params[0].
* Handler: people-service.js  →  this.on('rename', 'People', ...)
* HTTP example: POST /odata/v4/StarWarsPeople/People(<ID>)/rename  { "newName": "..." }
* 
* To restrict to authenticated users only, add:  @requires: 'authenticated-user'
* To restrict to a specific role, add:           @requires: 'Editor'
* See: labs/lab-04-auth/README.md (stretch exercise)
*/
({newName}: {newName: string}): People
        // metadata (do not use)
        __parameters: {newName: string}, __returns: People, __self: People
        kind: 'action'
      }
    };
};
/** All People and Aliens in Star Wars */
export class People extends _PeopleAspect(__.Entity) {
  static drafts: __.DraftOf<People>
}
/** All People and Aliens in Star Wars */
export class People_ extends Array<People> {
  static drafts: __.DraftsOf<People>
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
    films?: __.Composition.of.many<Film2Planets>
    residents?: __.Composition.of.many<Planet2People_>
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
    people?: __.Composition.of.many<Species2People_>
    films?: __.Composition.of.many<Film2Species_>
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
    films?: __.Composition.of.many<Film2Starships>
    pilots?: __.Composition.of.many<Starship2Pilot_>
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
    films?: __.Composition.of.many<Film2Vehicles>
    pilots?: __.Composition.of.many<Vehicle2Pilot_>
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
    films?: __.Composition.of.many<Film2Vehicles>
    pilots?: __.Composition.of.many<Vehicle2Pilot_>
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

// entity 'peopleCount'
export declare function _peopleCountAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    name?: __.Key<string>
    people_count?: number | null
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

// entity 'Film2People'
export declare function _Film2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    people?: __.Association.to<People> | null
    people_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2People>;
    readonly elements: __.ElementsOf<Film2People>;
    readonly actions: globalThis.Record<never, never>;
};
export class Film2People extends _Film2PeopleAspect(__.Entity) {
  static drafts: __.DraftOf<Film2People>
}
export class Film2People_ extends Array<Film2People> {
  static drafts: __.DraftsOf<Film2People>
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2People>;
    readonly elements: __.ElementsOf<Episode2People>;
    readonly actions: globalThis.Record<never, never>;
};
export class Episode2People extends _Episode2PeopleAspect(__.Entity) {
}
export class Episode2People_ extends Array<Episode2People> {
  $count?: number
}

// entity 'Episode'
export declare function _EpisodeAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    title?: string | null
    season_number?: number | null
    episode_number?: number | null
    air_date?: __.CdsDate | null
    director?: string | null
    writer?: string | null
    runtime?: number | null
    timeline?: string | null
    show?: __.Association.to<Show> | null
    show_ID?: string | null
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
}
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episode_ extends Array<Episode> {
  $count?: number
}

// entity 'Show'
export declare function _ShowAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    title?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Show>;
    readonly elements: __.ElementsOf<Show>;
    readonly actions: globalThis.Record<never, never>;
};
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show extends _ShowAspect(__.Entity) {
}
/** All Star Wars TV Shows, Animated Series, and Streaming Content */
export class Show_ extends Array<Show> {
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Species2People>;
    readonly elements: __.ElementsOf<Species2People>;
    readonly actions: globalThis.Record<never, never>;
};
export class Species2People extends _Species2PeopleAspect(__.Entity) {
  static drafts: __.DraftOf<Species2People>
}
export class Species2People_ extends Array<Species2People> {
  static drafts: __.DraftsOf<Species2People>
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Starship2Pilot>;
    readonly elements: __.ElementsOf<Starship2Pilot>;
    readonly actions: globalThis.Record<never, never>;
};
export class Starship2Pilot extends _Starship2PilotAspect(__.Entity) {
  static drafts: __.DraftOf<Starship2Pilot>
}
export class Starship2Pilot_ extends Array<Starship2Pilot> {
  static drafts: __.DraftsOf<Starship2Pilot>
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Vehicle2Pilot>;
    readonly elements: __.ElementsOf<Vehicle2Pilot>;
    readonly actions: globalThis.Record<never, never>;
};
export class Vehicle2Pilot extends _Vehicle2PilotAspect(__.Entity) {
  static drafts: __.DraftOf<Vehicle2Pilot>
}
export class Vehicle2Pilot_ extends Array<Vehicle2Pilot> {
  static drafts: __.DraftsOf<Vehicle2Pilot>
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Planet>;
    readonly elements: __.ElementsOf<Film2Planet>;
    readonly actions: globalThis.Record<never, never>;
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Starship>;
    readonly elements: __.ElementsOf<Film2Starship>;
    readonly actions: globalThis.Record<never, never>;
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Vehicle>;
    readonly elements: __.ElementsOf<Film2Vehicle>;
    readonly actions: globalThis.Record<never, never>;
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Species>;
    readonly elements: __.ElementsOf<Film2Species>;
    readonly actions: globalThis.Record<never, never>;
};
export class Film2Species extends _Film2SpeciesAspect(__.Entity) {
}
export class Film2Species_ extends Array<Film2Species> {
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Planet2People>;
    readonly elements: __.ElementsOf<Planet2People>;
    readonly actions: globalThis.Record<never, never>;
};
export class Planet2People extends _Planet2PeopleAspect(__.Entity) {
}
export class Planet2People_ extends Array<Planet2People> {
  $count?: number
}

// entity 'ChangeView'
export declare function _ChangeViewAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    parent?: __.Association.to<ChangeView> | null
    parent_ID?: string | null
    children?: __.Composition.of.many<ChangeView_>
    locale?: string | null
    text?: string | null
    attribute?: string | null
    valueChangedFrom?: string | null
    valueChangedTo?: string | null
    valueChangedFromLabel?: string | null
    valueChangedToLabel?: string | null
    entity?: string | null
    entityKey?: string | null
    objectID?: string | null
    modification?: ChangeView_modification | null
    valueDataType?: string | null
    createdAt?: __.DeepRequired<_.managed>['createdAt'] | null
    /** Canonical user ID */
    createdBy?: __.DeepRequired<_.managed>['createdBy'] | null
    transactionID?: number | null
    attributeLabel?: string | null
    entityLabel?: string | null
    modificationLabel?: string | null
    valueChangedFromLabelDateTime?: __.CdsDateTime | null
    valueChangedFromLabelDateTimeWTZ?: __.CdsDateTime | null
    valueChangedFromLabelTime?: __.CdsTime | null
    valueChangedFromLabelDate?: __.CdsDate | null
    valueChangedFromLabelTimestamp?: __.CdsTimestamp | null
    valueChangedToLabelDateTime?: __.CdsDateTime | null
    valueChangedToLabelDateTimeWTZ?: __.CdsDateTime | null
    valueChangedToLabelTime?: __.CdsTime | null
    valueChangedToLabelDate?: __.CdsDate | null
    valueChangedToLabelTimestamp?: __.CdsTimestamp | null
    valueTimeZone?: string | null
    LimitedDescendantCount?: number | null
    DistanceFromRoot?: number | null
    DrillState?: string | null
    LimitedRank?: number | null
    parent_entityKey?: string | null
    parent_entity?: string | null
    parent_parent_entityKey?: string | null
    parent_parent_entity?: string | null
  } & InstanceType<TBase>
    modification: typeof ChangeView_modification;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<ChangeView>;
    readonly elements: __.ElementsOf<ChangeView>;
    readonly actions: globalThis.Record<never, never>;
};
export class ChangeView extends _ChangeViewAspect(__.Entity) {
}
export class ChangeView_ extends Array<ChangeView> {
  $count?: number
}

export namespace People {
  export namespace Changed {
    // event
    export declare class v1 {
      static readonly kind: 'event';
      ID: __.Key<string>
      createdAt: __.CdsTimestamp | null
      /** Canonical user ID */
      createdBy: _.User | null
      modifiedAt: __.CdsTimestamp | null
      /** Canonical user ID */
      modifiedBy: _.User | null
      name: string | null
      height: _star_wars.IntegerLikeString | null
      mass: _star_wars.NumericString | null
      hair_color: string | null
      skin_color: string | null
      eye_color: string | null
      birth_year: _star_wars.YearString | null
      gender: string | null
      scoundrel: boolean | null
      homeworld: __.Association.to<Planet> | null
      films: __.Composition.of.many<Film2People_>
      species: __.Composition.of.many<Species2People_>
      vehicles: __.Composition.of.many<Vehicle2Pilot_>
      starships: __.Composition.of.many<Starship2Pilot_>
      displayTitle: string | null
      episodes: __.Association.to.many<Episode2People_>
    }
  }
}
/**
* Showcase: unbound function — returns the count of characters matching the given gender.
* No entity binding; runs custom handler logic in people-service.js.
* HTTP example: GET /odata/v4/StarWarsPeople/countByGender(gender='female')
*/
export declare const countByGender:  {
  // positional
  /**
* Showcase: unbound function — returns the count of characters matching the given gender.
* No entity binding; runs custom handler logic in people-service.js.
* HTTP example: GET /odata/v4/StarWarsPeople/countByGender(gender='female')
*/
(gender: string | null): globalThis.Promise<number | null> | number | null
  // named
  /**
* Showcase: unbound function — returns the count of characters matching the given gender.
* No entity binding; runs custom handler logic in people-service.js.
* HTTP example: GET /odata/v4/StarWarsPeople/countByGender(gender='female')
*/
({gender}: {gender?: string | null}): globalThis.Promise<number | null> | number | null
  // metadata (do not use)
  __parameters: {gender?: string | null}, __returns: globalThis.Promise<number | null> | number | null, __self: never
  kind: 'function'
}