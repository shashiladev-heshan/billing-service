import { Injectable } from '@nestjs/common';
import { AuthenticatedActor } from '../common/auth/authenticated-actor';
import { CheckoutRepository } from './checkout.repository';
import { CreateCheckoutDto } from './dto/create-checkout.dto';
import { CheckoutResponseDto } from './dto/checkout-response.dto';
import {
  CHECKOUT_WRITE_SCOPE,
  CheckoutNotPermittedError,
  CustomerNotFoundError,
} from './checkout.errors';

@Injectable()
export class CheckoutService {
  constructor(private readonly checkouts: CheckoutRepository) {}

  async placeOrder(
    actor: AuthenticatedActor,
    dto: CreateCheckoutDto,
  ): Promise<CheckoutResponseDto> {
    // Authorisation, in two parts: what this actor is allowed to do at all...
    if (!actor.scopes.includes(CHECKOUT_WRITE_SCOPE)) {
      throw new CheckoutNotPermittedError(actor.id);
    }

    // ...and which resource they may do it to. The customer comes from the
    // principal, never from the request, so there is no id for a caller to
    // swap in order to reach another tenant's account.
    const customer = await this.checkouts.findCustomerById(actor.customerId);
    if (!customer) {
      throw new CustomerNotFoundError(actor.customerId);
    }

    const orderId = await this.checkouts.createOrder(
      customer.id,
      dto.totalCents,
    );

    return { orderId, status: 'confirmed', totalCents: dto.totalCents };
  }
}
