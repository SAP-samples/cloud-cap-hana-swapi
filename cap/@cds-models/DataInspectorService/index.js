// This is an automatically generated file. Please do not change its contents manually!
const { createEntityProxy } = require('./../_')
// service
const DataInspectorService = { name: 'DataInspectorService' }
module.exports = DataInspectorService
module.exports.DataInspectorService = DataInspectorService
// EntityElement
module.exports.EntityElement = createEntityProxy(['DataInspectorService', 'EntityElement'], { target: { is_singular: true } })
module.exports.__Array_EntityElement_ = createEntityProxy(['DataInspectorService', 'EntityElement'], { target: { is_singular: false }})
// EntityDefinition
module.exports.EntityDefinition = createEntityProxy(['DataInspectorService', 'EntityDefinition'], { target: { is_singular: true }, customProps: ["dataSource"] })
module.exports.EntityDefinition_ = createEntityProxy(['DataInspectorService', 'EntityDefinition'], { target: { is_singular: false }})
// Data
module.exports.Data = createEntityProxy(['DataInspectorService', 'Data'], { target: { is_singular: true } })
module.exports.Data_ = createEntityProxy(['DataInspectorService', 'Data'], { target: { is_singular: false }})
// events
// actions
// enums
module.exports.EntityDefinition.dataSource ??= { Db: "db", Service: "service", Unknown: "unknown" }
