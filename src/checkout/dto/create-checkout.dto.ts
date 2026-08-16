import { IsInt, Max, Min } from 'class-validator';

export class CreateCheckoutDto {
  /**
   * Minor units, to keep money off floating point.
   *
   * The customer is NOT part of this payload — it is derived from the
   * authenticated principal, so a caller cannot check out against someone
   * else's account by editing the body.
   */
  @IsInt()
  @Min(1)
  @Max(100_000_000)
  totalCents!: number;
}
