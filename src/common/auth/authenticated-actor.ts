/**
 * The principal behind a request, as resolved by authentication.
 *
 * `customerId` is deliberately part of the principal rather than something the
 * client sends: a caller cannot point a mutation at another tenant's data by
 * editing a request body if the identifier never comes from the request body.
 */
export interface AuthenticatedActor {
  id: string;
  customerId: string;
  scopes: readonly string[];
}
