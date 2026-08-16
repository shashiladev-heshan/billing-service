import { UnauthenticatedError } from '../errors/domain-error';

export class MissingPrincipalError extends UnauthenticatedError {
  readonly code = 'UNAUTHENTICATED';
  readonly clientMessage = 'Authentication is required for this operation';

  constructor() {
    super('request reached a guarded route with no authenticated principal');
  }
}
