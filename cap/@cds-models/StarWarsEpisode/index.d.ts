// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './..';
import * as _star_wars from './../star/wars';
import * as __ from './../_';

export default class {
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
    show?: __.Association.to<_star_wars.Show> | null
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
}
/**
* A single episode of a Star Wars TV show.
* Owned by Show via composition (cascade delete applies).
*/
export class Episodes extends Array<Episode> {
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
    planet?: __.Association.to<_star_wars.Planet> | null
    planet_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Planet>;
    readonly elements: __.ElementsOf<Episode2Planet>;
    readonly actions: globalThis.Record<never, never>;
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Starship>;
    readonly elements: __.ElementsOf<Episode2Starship>;
    readonly actions: globalThis.Record<never, never>;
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
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Vehicle>;
    readonly elements: __.ElementsOf<Episode2Vehicle>;
    readonly actions: globalThis.Record<never, never>;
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
    specie?: __.Association.to<_star_wars.Species> | null
    specie_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Episode2Species>;
    readonly elements: __.ElementsOf<Episode2Species>;
    readonly actions: globalThis.Record<never, never>;
};
export class Episode2Species extends _Episode2SpeciesAspect(__.Entity) {
}
export class Episode2Species_ extends Array<Episode2Species> {
  $count?: number
}

// entity 'CloneWarsChronologicalOrder'
export declare function _CloneWarsChronologicalOrderAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    show?: __.Association.to<_star_wars.Show> | null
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
    homeworld?: __.Association.to<_star_wars.Planet> | null
    homeworld_ID?: string | null
    films?: __.Composition.of.many<Film2People_>
    species?: __.Composition.of.many<Species2People_>
    vehicles?: __.Composition.of.many<Vehicle2Pilot_>
    starships?: __.Composition.of.many<Starship2Pilot_>
    shows?: __.Composition.of.many<Show2People_>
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

// entity 'Film2People'
export declare function _Film2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<_star_wars.Film> | null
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
}
export class Film2People_ extends Array<Film2People> {
  $count?: number
}

// entity 'Species2People'
export declare function _Species2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    species?: __.Association.to<_star_wars.Species> | null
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
}
export class Species2People_ extends Array<Species2People> {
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
}
export class Vehicle2Pilot_ extends Array<Vehicle2Pilot> {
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
}
export class Starship2Pilot_ extends Array<Starship2Pilot> {
  $count?: number
}

// entity 'Show2People'
export declare function _Show2PeopleAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    show?: __.Association.to<_star_wars.Show> | null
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
}
export class Show2People_ extends Array<Show2People> {
  $count?: number
}

// entity 'Film2Starship'
export declare function _Film2StarshipAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<_star_wars.Film> | null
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
    film?: __.Association.to<_star_wars.Film> | null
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
