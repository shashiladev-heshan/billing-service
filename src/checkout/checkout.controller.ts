import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../common/auth/auth.guard';
import { CurrentActor } from '../common/auth/current-actor.decorator';
import type { AuthenticatedActor } from '../common/auth/authenticated-actor';
import { CheckoutService } from './checkout.service';
import { CreateCheckoutDto } from './dto/create-checkout.dto';
import { CheckoutResponseDto } from './dto/checkout-response.dto';

@Controller({ path: 'checkout', version: '1' })
export class CheckoutController {
  constructor(private readonly checkout: CheckoutService) {}

  @UseGuards(AuthGuard)
  @Post()
  create(
    @CurrentActor() actor: AuthenticatedActor,
    @Body() dto: CreateCheckoutDto,
  ): Promise<CheckoutResponseDto> {
    return this.checkout.placeOrder(actor, dto);
  }
}
