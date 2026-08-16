import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import type { Request } from 'express';
import { AuthenticatedActor } from './authenticated-actor';
import { MissingPrincipalError } from './auth.errors';

/**
 * Establishes *who* is calling. It does not decide *what* they may do — that is
 * an authorisation decision, and it lives with the resource in the service.
 *
 * NOTE: this service has no authentication provider wired yet. Nothing
 * populates `request.actor`, so every guarded route currently fails closed with
 * 401. Replace the read below with the real token/session verification when the
 * provider lands; the guard fails shut in the meantime by design.
 */
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<RequestWithActor>();
    if (!request.actor) {
      throw new MissingPrincipalError();
    }
    return true;
  }
}

export interface RequestWithActor extends Request {
  actor?: AuthenticatedActor;
}
