import 'dotenv/config';

function required(name: string) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} environment variable is required`);
  }
  return value;
}

export const env = {
  port: Number(process.env.ROOM_SERVICE_PORT || 4002),
  jwtSecret: required('JWT_SECRET'),
};
