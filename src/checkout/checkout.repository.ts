import { Injectable } from '@nestjs/common';
import { DataSource } from 'typeorm';
import { CheckoutStorageError } from './checkout.errors';

export interface CustomerRow {
  id: string;
  email: string;
}

export interface OrderRow {
  id: string;
}

@Injectable()
export class CheckoutRepository {
  private connecting?: Promise<DataSource>;

  constructor(private readonly db: DataSource) {}

  async findCustomerById(customerId: string): Promise<CustomerRow | null> {
    const rows = await this.run<CustomerRow>(
      'findCustomerById',
      'SELECT id, email FROM customers WHERE id = $1',
      [customerId],
    );
    return rows[0] ?? null;
  }

  async createOrder(customerId: string, totalCents: number): Promise<string> {
    const rows = await this.run<OrderRow>(
      'createOrder',
      'INSERT INTO orders (customer_id, total_cents) VALUES ($1, $2) RETURNING id',
      [customerId, totalCents],
    );
    return rows[0].id;
  }

  /**
   * Every query goes through here so that driver-level failures are translated
   * into a domain error exactly once. The raw cause is attached for the logs
   * and never reaches the response body.
   */
  private async run<T>(
    operation: string,
    sql: string,
    parameters: unknown[],
  ): Promise<T[]> {
    try {
      const connection = await this.connection();
      const rows: unknown = await connection.query(sql, parameters);
      return rows as T[];
    } catch (err) {
      throw new CheckoutStorageError(operation, { cause: err });
    }
  }

  /** Connects on first use; see DatabaseModule for why not at boot. */
  private connection(): Promise<DataSource> {
    if (this.db.isInitialized) {
      return Promise.resolve(this.db);
    }
    this.connecting ??= this.db.initialize().catch((err: unknown) => {
      // Clear the memo so a transient outage does not poison every later
      // request with the same rejected promise.
      this.connecting = undefined;
      throw err;
    });
    return this.connecting;
  }
}
