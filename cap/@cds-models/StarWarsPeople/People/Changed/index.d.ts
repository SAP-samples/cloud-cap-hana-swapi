// This is an automatically generated file. Please do not change its contents manually!
import * as _ from './../../..';
import * as _star_wars from './../../../star/wars';
import * as _StarWarsPeople from './../..';
import * as __ from './../../../_';

// event
export declare class v1 {
  readonly kind: 'event';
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
  homeworld: __.Association.to<_StarWarsPeople.Planet> | null
  films: __.Composition.of.many<_StarWarsPeople.Film2People_>
  species: __.Composition.of.many<_StarWarsPeople.Species2People_>
  vehicles: __.Composition.of.many<_StarWarsPeople.Vehicle2Pilot_>
  starships: __.Composition.of.many<_StarWarsPeople.Starship2Pilot_>
  displayTitle: string | null
  episodes: __.Association.to.many<_StarWarsPeople.Episode2People_>
}