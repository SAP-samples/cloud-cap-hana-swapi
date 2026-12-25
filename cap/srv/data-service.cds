/**
 * Exposes data + entity metadata. It reads every table past the authorization
 * of the other services, so only an admin may use it.
 */
@requires:'admin'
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