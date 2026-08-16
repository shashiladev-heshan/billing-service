/**
 * Base class for every failure the domain can express.
 *
 * Domain errors carry meaning, not HTTP status codes — mapping a failure onto a
 * response is the exception filter's job, so services never need to know they
 * are being called over HTTP.
 */
export abstract class DomainError extends Error {
  /** Stable, machine-readable code. Part of the public API contract. */
  abstract readonly code: string;

  /**
   * Message returned to the caller. Must never contain stack traces, driver
   * messages, SQL fragments, file paths or upstream response bodies — those
   * belong in the logs, correlated by request id.
   */
  abstract readonly clientMessage: string;

  constructor(message: string, options?: ErrorOptions) {
    super(message, options);
    this.name = new.target.name;
  }
}

/** The caller did not present a usable principal. */
export abstract class UnauthenticatedError extends DomainError {}

/** The caller is known, but not permitted to perform this operation. */
export abstract class ForbiddenError extends DomainError {}

/** The addressed resource does not exist, or is not visible to this caller. */
export abstract class NotFoundError extends DomainError {}

/** A dependency failed. The request may succeed if retried. */
export abstract class UnavailableError extends DomainError {}
