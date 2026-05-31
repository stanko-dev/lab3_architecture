import 'dotenv/config';

function required(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }
  return value;
}

export const env = {
  port: Number(process.env.BOOKING_SERVICE_PORT || 4003),
  jwtSecret: required('JWT_SECRET'),
};
