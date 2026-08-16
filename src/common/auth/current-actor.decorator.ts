import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { AuthenticatedActor } from './authenticated-actor';
import { MissingPrincipalError } from './auth.errors';
import type { RequestWithActor } from './auth.guard';

/**
 * Binds the authenticated principal to a handler parameter. Only meaningful on
 * routes behind {@link AuthGuard}; it throws rather than yielding `undefined`
 * so a missing guard is a loud failure instead of a silent anonymous request.
 */
export const CurrentActor = createParamDecorator(
  (_data: unknown, context: ExecutionContext): AuthenticatedActor => {
    const request = context.switchToHttp().getRequest<RequestWithActor>();
    if (!request.actor) {
      throw new MissingPrincipalError();
    }
    return request.actor;
  },
);
