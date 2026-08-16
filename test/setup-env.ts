// Test setup: supplies the required environment so AppModule's boot-time
// config validation is satisfied. Values are obviously fake and point at
// nothing — no connection is opened unless a test exercises a repository.
process.env.DATABASE_URL ??= 'postgres://test:test_dummy@127.0.0.1:5432/test';
process.env.PORT ??= '3000';
