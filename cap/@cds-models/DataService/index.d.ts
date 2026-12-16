// This is an automatically generated file. Please do not change its contents manually!
import * as __ from './../_';

/** Exposes data + entity metadata */
export default class {
}

// entity 'Entity'
export declare function _EntityAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    name?: __.Key<string>
    columns?: __.Composition.of.many<Entities.columns>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Entity>;
    readonly elements: __.ElementsOf<Entity>;
    readonly actions: globalThis.Record<never, never>;
};
/** Metadata like name and columns/elements */
export class Entity extends _EntityAspect(__.Entity) {
}
/** Metadata like name and columns/elements */
export class Entities extends Array<Entity> {
  $count?: number
}

// entity 'Data'
export declare function _DataAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    dummy?: __.Key<string>
    record?: Array<{   column?: string | null,   data?: string | null, }>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Data>;
    readonly elements: __.ElementsOf<Data>;
    readonly actions: globalThis.Record<never, never>;
};
/** The actual data, organized by column name */
export class Data extends _DataAspect(__.Entity) {
}
/** The actual data, organized by column name */
export class Data_ extends Array<Data> {
  $count?: number
}

export namespace Entities {
  // entity 'column'
  export function _columnAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
    new (...args: any[]): {
        up_?: __.Key<__.Association.to<Entity>>
        up__name?: __.Key<string>
        name?: string | null
        type?: string | null
        isKey?: boolean | null
    } & InstanceType<TBase>
        readonly kind: 'entity';
        readonly keys: __.KeysOf<column>;
        readonly elements: __.ElementsOf<column>;
        readonly actions: globalThis.Record<never, never>;
  };
  export class column extends _columnAspect(__.Entity) {
  }
  export class columns extends Array<column> {
    $count?: number
  }
  
}