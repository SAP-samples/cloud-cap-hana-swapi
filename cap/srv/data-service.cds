/**
 * Exposes data + entity metadata. Can read every persisted table directly
 * (bypassing service-layer authorization), so access is restricted to
 * 'admin' in srv/services-auth.cds by default.
 */
@protocol: ['odata-v4', 'graphql', 'rest']
service DataService @( path:'-data' ) {

  /**
   * Metadata like name and columns/elements
   */
  entity Entities {
    key name : String;
    columns: Composition of many {
      name :  String;
      type :  String;
      isKey:  Boolean;
    }
  }

  /**
   * The actual data, organized by column name
   */
  entity Data {
    key dummy: String;
    record   : array of {
      column : String;
      data   : String;
    }
  }

}