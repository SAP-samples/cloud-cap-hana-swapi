// This is an automatically generated file. Please do not change its contents manually!
import * as __ from './../../_';
import * as _ from './../..';

// enum
export const ChangeView_modification: {
  Create: "create",
  Update: "update",
  Delete: "delete",
}
export type ChangeView_modification = "create" | "update" | "delete"

// enum
export const Change_modification: {
  Create: "create",
  Update: "update",
  Delete: "delete",
}
export type Change_modification = "create" | "update" | "delete"

// entity 'aspect'
export declare function _aspectAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    changes?: __.Association.to.many<ChangeView_>
    ID?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<aspect>;
    readonly elements: __.ElementsOf<aspect>;
    readonly actions: globalThis.Record<never, never>;
};
/** Used in cds-plugin.js as template for tracked entities */
export class aspect extends _aspectAspect(__.Entity) {
}
/** Used in cds-plugin.js as template for tracked entities */
export class aspect_ extends Array<aspect> {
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

// entity 'i18nKey'
export declare function _i18nKeyAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    locale?: __.Key<string>
    text?: string | null
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<i18nKey>;
    readonly elements: __.ElementsOf<i18nKey>;
    readonly actions: globalThis.Record<never, never>;
};
export class i18nKey extends _i18nKeyAspect(__.Entity) {
}
export class i18nKeys extends Array<i18nKey> {
  $count?: number
}

// entity 'CHANGE_TRACKING_DUMMY'
export declare function _CHANGE_TRACKING_DUMMYAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    X?: __.Key<string>
  } & InstanceType<TBase>
    readonly kind: 'entity';
    readonly keys: __.KeysOf<CHANGE_TRACKING_DUMMY>;
    readonly elements: __.ElementsOf<CHANGE_TRACKING_DUMMY>;
    readonly actions: globalThis.Record<never, never>;
};
export class CHANGE_TRACKING_DUMMY extends _CHANGE_TRACKING_DUMMYAspect(__.Entity) {
}
export class CHANGE_TRACKING_DUMMY_ extends Array<CHANGE_TRACKING_DUMMY> {
  $count?: number
}

// entity 'Change'
export declare function _ChangeAspect<TBase extends new (...args: any[]) => object>(Base: TBase): {
  new (...args: any[]): {
    ID?: __.Key<string>
    parent?: __.Association.to<Change> | null
    parent_ID?: string | null
    children?: __.Composition.of.many<Changes>
    attribute?: string | null
    valueChangedFrom?: string | null
    valueChangedTo?: string | null
    valueChangedFromLabel?: string | null
    valueChangedToLabel?: string | null
    entity?: string | null
    entityKey?: string | null
    objectID?: string | null
    modification?: Change_modification | null
    valueDataType?: string | null
    createdAt?: __.DeepRequired<_.managed>['createdAt'] | null
    /** Canonical user ID */
    createdBy?: __.DeepRequired<_.managed>['createdBy'] | null
    transactionID?: number | null
  } & InstanceType<ReturnType<typeof _._cuidAspect<TBase>>>
    modification: typeof Change_modification;
    readonly kind: 'entity';
    readonly keys: __.KeysOf<Change> & typeof _.cuid.keys;
    readonly elements: __.ElementsOf<Change>;
    readonly actions: typeof _.cuid.actions & globalThis.Record<never, never>;
};
export class Change extends _ChangeAspect(__.Entity) {
}
export class Changes extends Array<Change> {
  $count?: number
}
