export class CheckoutResponseDto {
  orderId!: string;
  status!: 'confirmed';
  totalCents!: number;
}
