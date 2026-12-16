// This is an automatically generated file. Please do not change its contents manually!
import * as __ from './../_';

export default class {
}

// enum
export const EntityDefinition_dataSource: {
  Db: "db",
  Service: "service",
  Unknown: "unknown",
}
export type EntityDefinition_dataSource = "db" | "service" | "unknown"

// entity 'EntityElement'
export declare function _EntityElementAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    name?: string | null
    type?: string | null
    length?: number | null
    defaultValue?: string | null
    isKey?: boolean | null
    isNotNull?: boolean | null
    isSensitive?: boolean | null
    isVirtual?: boolean | null
  } & InstanceType<TBase>
    readonly kind: 'type';
    readonly keys: __.KeysOf<EntityElement>;
    readonly elements: __.ElementsOf<EntityElement>;
    readonly actions: globalThis.Record<never, never>;
};
/** Represents metadata of each element of an Entity. */
export class EntityElement extends _EntityElementAspect(__.Entity) {
}

// entity 'EntityDefinition'
export declare function _EntityDefinitionAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    name?: __.Key<string>
    title?: string | null
    dataSource?: EntityDefinition_dataSource | null
    elements?: Array<EntityElement>
  } & InstanceType<TBase>
    dataSource: typeof EntityDefinition_dataSource;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<EntityDefinition>;
    readonly elements: __.ElementsOf<EntityDefinition>;
    readonly actions: globalThis.Record<never, never>;
};
/**
* Represents metadata of an Entity.
* Data are exposed through 'Entities' in CAP. 'View' and 'Projection' are also of *kind* 'Entity'.
* Find more details at https://cap.cloud.sap/docs/cds/csn#entity-definitions
*/
export class EntityDefinition extends _EntityDefinitionAspect(__.Entity) {
}
/**
* Represents metadata of an Entity.
* Data are exposed through 'Entities' in CAP. 'View' and 'Projection' are also of *kind* 'Entity'.
* Find more details at https://cap.cloud.sap/docs/cds/csn#entity-definitions
*/
export class EntityDefinition_ extends Array<EntityDefinition> {
  $count?: number
}

// entity 'Data'
export declare function _DataAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    entityName?: __.Key<string>
    recordKey?: __.Key<string>
    record?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Data>;
    readonly elements: __.ElementsOf<Data>;
    readonly actions: globalThis.Record<never, never>;
};
/**
* Represents data of each row/record of an Entity.
* 
* GET requests can be made in either of these two OData compliant ways only:
* 1. To get a single record of an entity 'Foo' by its key 'Bar', use OData query by ID: /(entityName='Foo',recordKey='Bar=value')
* For composite key 'ABC' and 'XYZ', use '&' as separator: /(entityName='Foo',recordKey='ABC=value&XYZ=value')
* 2. To get multiple records of an entity 'Foo', provide OData filter : $filter=entityName eq 'Foo'
* 
* A singular GET request for all records of all entities is not supported.
* 
* To $select, $filter and $orderby on certain columns of the entity records (dynamic metadata),
* custom query options (r_select, r_filter and r_orderby respectively) are accepted that only work on the record columns.
*/
export class Data extends _DataAspect(__.Entity) {
}
/**
* Represents data of each row/record of an Entity.
* 
* GET requests can be made in either of these two OData compliant ways only:
* 1. To get a single record of an entity 'Foo' by its key 'Bar', use OData query by ID: /(entityName='Foo',recordKey='Bar=value')
* For composite key 'ABC' and 'XYZ', use '&' as separator: /(entityName='Foo',recordKey='ABC=value&XYZ=value')
* 2. To get multiple records of an entity 'Foo', provide OData filter : $filter=entityName eq 'Foo'
* 
* A singular GET request for all records of all entities is not supported.
* 
* To $select, $filter and $orderby on certain columns of the entity records (dynamic metadata),
* custom query options (r_select, r_filter and r_orderby respectively) are accepted that only work on the record columns.
*/
export class Data_ extends Array<Data> {
  $count?: number
}
