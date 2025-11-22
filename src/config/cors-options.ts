import { CorsOptions } from '@nestjs/common/interfaces/external/cors-options.interface';
import { allowedOrigins } from './allowed-origins';

export const corsOptions: CorsOptions = {
  origin: allowedOrigins,
  credentials: true, // cookies/auth headers
};
