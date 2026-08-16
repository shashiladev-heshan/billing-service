import {
  ForbiddenError,
  NotFoundError,
  UnavailableError,
} from '../common/errors/domain-error';

export const CHECKOUT_WRITE_SCOPE = 'checkout:write';

export class CustomerNotFoundError extends NotFoundError {
  readonly code = 'CUSTOMER_NOT_FOUND';
  readonly clientMessage = 'No billing account exists for this caller';

  constructor(readonly customerId: string) {
    super(`customer ${customerId} not found`);
  }
}

export class CheckoutNotPermittedError extends ForbiddenError {
  readonly code = 'CHECKOUT_NOT_PERMITTED';
  readonly clientMessage = 'This caller is not permitted to place orders';

  constructor(readonly actorId: string) {
    super(`actor ${actorId} lacks the ${CHECKOUT_WRITE_SCOPE} scope`);
  }
}

export class CheckoutStorageError extends UnavailableError {
  readonly code = 'CHECKOUT_STORAGE_UNAVAILABLE';
  readonly clientMessage = 'Could not complete the checkout, please retry';

  constructor(operation: string, options?: ErrorOptions) {
    super(`checkout storage operation "${operation}" failed`, options);
  }
}
