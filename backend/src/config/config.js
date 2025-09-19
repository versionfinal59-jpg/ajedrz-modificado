import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Cargar variables de entorno
dotenv.config({ path: path.join(__dirname, '../../.env') });

const env = process.env.NODE_ENV || 'development';

const baseConfig = {
  env,
  port: parseInt(process.env.PORT, 10) || 3001,
  host: process.env.HOST || '0.0.0.0',
  api: {
    prefix: process.env.API_PREFIX || '/api',
    version: process.env.API_VERSION || 'v1',
  },
  cors: {
    origin: process.env.CORS_ORIGIN || 'http://localhost:5000',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    credentials: true,
  },
  rateLimit: {
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10) || 15 * 60 * 1000, // 15 minutos
    max: parseInt(process.env.RATE_LIMIT_MAX, 10) || 100, // límite por IP
  },
  logs: {
    level: process.env.LOG_LEVEL || 'debug',
    dir: path.join(__dirname, '../logs'),
  },
  uploads: {
    dir: process.env.UPLOAD_DIR || path.join(__dirname, '../../uploads'),
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE, 10) || 5 * 1024 * 1024, // 5MB
  },
};

const environmentConfigs = {
  development: {
    db: {
      url: process.env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ajedreztorns_dev',
    },
    jwt: {
      secret: process.env.JWT_SECRET || 'dev-secret-key',
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
      refreshSecret: process.env.REFRESH_TOKEN_SECRET || 'dev-refresh-secret-key',
      refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '30d',
    },
    supabase: {
      url: process.env.SUPABASE_URL || '',
      key: process.env.SUPABASE_KEY || '',
      jwtSecret: process.env.SUPABASE_JWT_SECRET || '',
      serviceRole: process.env.SUPABASE_SERVICE_ROLE || '',
    },
    email: {
      service: 'local', // 'local' o 'smtp' o 'sendgrid'
      from: process.env.EMAIL_FROM || 'AjedrezTorns <noreply@ajedreztorns.dev>',
      smtp: {
        host: process.env.SMTP_HOST || 'smtp.example.com',
        port: parseInt(process.env.SMTP_PORT, 10) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER || '',
          pass: process.env.SMTP_PASS || '',
        },
      },
    },
  },
  test: {
    db: {
      url: process.env.TEST_DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/ajedreztorns_test',
    },
    jwt: {
      secret: 'test-secret-key',
      expiresIn: '1h',
      refreshSecret: 'test-refresh-secret-key',
      refreshExpiresIn: '7d',
    },
  },
  production: {
    db: {
      url: process.env.DATABASE_URL,
    },
    jwt: {
      secret: process.env.JWT_SECRET,
      expiresIn: process.env.JWT_EXPIRES_IN || '1d',
      refreshSecret: process.env.REFRESH_TOKEN_SECRET,
      refreshExpiresIn: process.env.REFRESH_TOKEN_EXPIRES_IN || '30d',
    },
    supabase: {
      url: process.env.SUPABASE_URL,
      key: process.env.SUPABASE_KEY,
      jwtSecret: process.env.SUPABASE_JWT_SECRET,
      serviceRole: process.env.SUPABASE_SERVICE_ROLE,
    },
    email: {
      service: process.env.EMAIL_SERVICE || 'smtp',
      from: process.env.EMAIL_FROM || 'AjedrezTorns <noreply@ajedreztorns.com>',
      smtp: {
        host: process.env.SMTP_HOST,
        port: parseInt(process.env.SMTP_PORT, 10) || 587,
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      },
    },
  },
};

// Combinar configuraciones
const config = {
  ...baseConfig,
  ...(environmentConfigs[env] || environmentConfigs.development),
};

// Validar configuraciones requeridas
if (!config.db.url) {
  throw new Error('DATABASE_URL no está definido en las variables de entorno');
}

if (env === 'production' && !config.jwt.secret) {
  throw new Error('JWT_SECRET no está definido en las variables de entorno para producción');
}

export default config;
