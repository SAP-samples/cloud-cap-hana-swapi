const cds = require('@sap/cds')
const log = cds.log('data')

class DataService extends cds.ApplicationService { init(){

  const entities = (req, name) => {
    const { dataSource } = queryOptions(req)
    const srvPrefixes = cds.db.model.all('service').map(srv => srv.name+'.')
    const dataSourceFilter = dataSource === 'db'
      ? e => e['@cds.persistence.skip'] !== true // for DB, excl. entities w/o persistence
      : e => !!srvPrefixes.find(srvName => e.name.startsWith(srvName)) // only entities reachable from a service

    return cds.db.model.all('entity')
      .filter (e => name ? e.name === name : true)  // honor name filter from request, if any
      .filter (e => !e.name.startsWith('DRAFT.'))  // exclude synthetic stuff
      .filter (e => !e.name.startsWith('DataService.'))  // exclude this service
      .filter (dataSourceFilter)
      .sort((e1, e2) => e1.name.localeCompare(e2.name))
      .map(e => {
        const columns = Object.entries(e.elements)
          .filter(([_, el]) => !(el instanceof cds.Association)) // exclude assocs+compositions
          .map(([name, el]) => { return { name, type: el.type, isKey:!!el.key }})
        return { name: e.name, columns }
      })
  }

  this.on ('READ', 'Entities', req => entities(req, req.data?.name))

  // /Entities(...)/columns: without a handler, CAP would look for them in the database
  this.on ('READ', 'Entities.columns', req => {
    const { up__name: entityName, name } = req.data ?? {}
    const found = entities(req, entityName)
    if (!found.length)  return req.reject(404, 'No such entity: ' + entityName)

    const columns = found
      .flatMap(e => e.columns.map(column => ({ up__name: e.name, ...column })))
      .filter(column => name ? column.name === name : true)
    const { rows, offset } = req.query.SELECT.limit ?? {}  // honor $skip / $top
    const start = offset?.val ?? 0
    const page = columns.slice(start, rows ? start + rows.val : undefined)
    page.$count = columns.length
    return page
  })

  this.on ('READ', 'Data', async req => {
    const { entity: entityName, dataSource: dataSourceName } = queryOptions(req)
    if (!entityName)  return req.reject(400, `Must provide 'entity' query`)
    const entity = cds.db.model.definitions[entityName]
    if (!entity)  return req.reject(404, 'No such entity: ' + entityName)

    const query = SELECT.from(entity)
    query.SELECT.limit = req.query.SELECT.limit  // forward $skip / $top

    const dataSource = findDataSource(dataSourceName, entityName)
    const res = await dataSource.run(query)
    return res.map((line) => {
      const record = Object.entries(line).map(([column, data]) => {return {column, data}})
      return { record }
    })
  })

  return super.init()
}}

module.exports = { DataService }

// The options of the URL. A request CAP sends itself, such as the check that the
// parent of a child exists, has no HTTP request; the context still has it.
function queryOptions(req) {
  return (req.req ?? cds.context?.http?.req)?.query ?? {}
}

function findDataSource(dataSourceName, entityName) {
  for (let srv of Object.values(cds.services)) { // all connected services
    if (!srv.name)  continue // FIXME intermediate/pending in cds.services ?
    if (dataSourceName === srv.name || entityName.startsWith(srv.name+'.')) {
      log._debug && log.debug(`using ${srv.name} as data source`)
      return srv
    }
  }
  return cds.services.db // fallback
}