// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './..';
import * as _star_wars from './../star/wars';
import * as __ from './../_';

export default class {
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
  static drafts: __.DraftOf<Species>
}
export class Species_ extends Array<Species> {
  static drafts: __.DraftsOf<Species>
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

// entity 'Film2Species'
export declare function _Film2SpeciesAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    film?: __.Association.to<Film> | null
    film_ID?: string | null
    specie?: __.Association.to<Species> | null
    specie_ID?: string | null
    species?: __.Association.to<Species> | null
    species_ID?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Film2Species>;
    readonly elements: __.ElementsOf<Film2Species>;
    readonly actions: globalThis.Record<never, never>;
};
export class Film2Species extends _Film2SpeciesAspect(__.Entity) {
  static drafts: __.DraftOf<Film2Species>
}
export class Film2Species_ extends Array<Film2Species> {
  static drafts: __.DraftsOf<Film2Species>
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
}
export class Film2People_ extends Array<Film2People> {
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
