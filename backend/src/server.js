import express from 'express';
import http from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createClient } from '@supabase/supabase-js';
import { fileURLToPath } from 'url';
import path from 'path';
import fs from 'fs';
import { v4 as uuidv4 } from 'uuid';
import config from './config/config.js';
import { errorHandler, notFound } from './middleware/error.middleware.js';
import { logger, stream } from './utils/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Crear aplicación Express
const app = express();
const server = http.createServer(app);

// Configurar Socket.IO con opciones mejoradas
const io = new Server(server, {
  cors: {
    origin: config.cors.origin,
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
  },
  path: '/socket.io/',
  pingTimeout: 30000, // 30 segundos
  pingInterval: 25000, // 25 segundos
  maxHttpBufferSize: 1e8, // 100MB para archivos grandes
  transports: ['websocket', 'polling'],
  allowEIO3: true, // Compatibilidad con versiones anteriores
});

// Importar controlador de notificaciones
import { initWebSocket, gameNotifications, tournamentNotifications, chatNotifications, systemNotifications } from './controllers/notification.controller.js';

// Inicializar WebSocket server
initWebSocket(server);

// Configurar Supabase (opcional para desarrollo)
let supabase = null;
if (config.supabase.url && config.supabase.key) {
  const supabaseUrl = config.supabase.url;
  const supabaseKey = config.supabase.key;
  supabase = createClient(supabaseUrl, supabaseKey, {
    auth: {
      autoRefreshToken: true,
      persistSession: true,
    },
  });
  console.log('✅ Supabase conectado correctamente');
} else {
  console.log('⚠️ Supabase no configurado - funcionando en modo desarrollo local');
}

// Middleware básico
app.use(helmet());
app.use(cors(config.cors));
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Logging de solicitudes HTTP
if (config.env !== 'test') {
  // Crear directorio de logs si no existe
  if (!fs.existsSync(config.logs.dir)) {
    fs.mkdirSync(config.logs.dir, { recursive: true });
  }
  
  const accessLogStream = fs.createWriteStream(
    path.join(config.logs.dir, 'access.log'),
    { flags: 'a' }
  );
  
  app.use(morgan('combined', { stream: accessLogStream }));
  app.use(morgan('dev', { stream }));
}

// Límite de tasa para prevenir ataques de fuerza bruta
const limiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.max,
  message: 'Demasiadas solicitudes desde esta IP, por favor inténtalo de nuevo más tarde.',
});
app.use(limiter);

// Servir archivos estáticos
app.use('/uploads', express.static(path.join(__dirname, '../../uploads')));

// Servir el frontend
app.use(express.static(path.join(__dirname, '../../frontend/dist')));

// Rutas de API
app.get(`${config.api.prefix}/health`, (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'Servidor funcionando correctamente',
    environment: config.env,
    timestamp: new Date().toISOString(),
  });
});

// Ruta para servir una página HTML básica en la ruta principal
app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>AjedrezTorns 1.8</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          margin: 0;
          padding: 20px;
          background-color: #f5f5f5;
          color: #333;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
          background-color: white;
          padding: 20px;
          border-radius: 5px;
          box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        h1 {
          color: #2c3e50;
          border-bottom: 2px solid #3498db;
          padding-bottom: 10px;
        }
        .btn {
          display: inline-block;
          background-color: #3498db;
          color: white;
          padding: 10px 15px;
          text-decoration: none;
          border-radius: 4px;
          margin-top: 15px;
        }
        .btn:hover {
          background-color: #2980b9;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>Bienvenido a AjedrezTorns 1.8</h1>
        <p>Esta es la página principal del proyecto AjedrezTorns.</p>
        <p>El frontend completo aún no está disponible, pero puedes acceder a la API y su documentación.</p>
        <div>
          <a href="/api" class="btn">Acceder a la API</a>
          <a href="/api-docs" class="btn">Ver documentación</a>
        </div>
      </div>
    </body>
    </html>
  `);
});

// Ruta para manejar otras rutas que no sean de la API
app.get('*', (req, res, next) => {
  // Excluir rutas de API
  if (!req.path.startsWith(config.api.prefix) && !req.path.startsWith('/api-docs')) {
    res.redirect('/');
  } else {
    // Continuar con la siguiente ruta para peticiones a la API
    next();
  }
});

// Manejo de errores
app.use(notFound);
app.use(errorHandler);

// Manejo de conexiones de Socket.IO con autenticación
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      logger.warn('Intento de conexión sin token');
      return next(new Error('No se proporcionó token de autenticación'));
    }
    
    // Verificar el token JWT con Supabase
    const { data: { user }, error } = await supabase.auth.getUser(token);
    
    if (error || !user) {
      logger.warn(`Token inválido o expirado: ${error?.message}`);
      return next(new Error('Token inválido o expirado'));
    }
    
    // Adjuntar el usuario al socket para su uso posterior
    socket.user = user;
    logger.info(`Usuario autenticado: ${user.email} (${user.id})`);
    next();
  } catch (error) {
    logger.error('Error en autenticación WebSocket:', error);
    next(new Error('Error de autenticación'));
  }
});

// Manejo de conexiones de Socket.IO
io.on('connection', (socket) => {
  const userId = socket.user?.id;
  logger.info(`Nuevo cliente conectado: ${userId} (${socket.id})`);
  
  // Unir al usuario a su sala personal
  if (userId) {
    socket.join(`user_${userId}`);
    
    // Notificar al usuario que está conectado
    systemNotifications.success(userId, 'Conectado al servidor de notificaciones');
  }
  
  // Manejar suscripciones a canales
  socket.on('subscribe', (channels) => {
    if (Array.isArray(channels)) {
      channels.forEach(channel => {
        socket.join(channel);
        logger.debug(`Usuario ${userId} suscrito a ${channel}`);
      });
    }
  });
  
  // Manejar cancelación de suscripciones
  socket.on('unsubscribe', (channels) => {
    if (Array.isArray(channels)) {
      channels.forEach(channel => {
        socket.leave(channel);
        logger.debug(`Usuario ${userId} canceló suscripción a ${channel}`);
      });
    }
  });
  
  // Unirse a una partida
  socket.on('joinGame', (gameId) => {
    if (!gameId) return;
    
    const room = `game_${gameId}`;
    socket.join(room);
    logger.info(`Usuario ${userId} se unió a la partida ${gameId}`);
    
    // Notificar a los demás jugadores
    socket.to(room).emit('game:player_joined', { userId, gameId });
  });
  
  // Mover una pieza
  socket.on('move', (data) => {
    const { gameId, move, fen } = data || {};
    if (!gameId || !move || !fen) return;
    
    const room = `game_${gameId}`;
    
    // Validar que el usuario es parte de esta partida
    // (implementar lógica de validación según tu aplicación)
    
    // Notificar a todos en la sala de la partida
    gameNotifications.moveMade(gameId, { 
      move, 
      fen, 
      playerId: userId,
      timestamp: new Date().toISOString() 
    });
    
    logger.info(`Movimiento en partida ${gameId} por ${userId}: ${move}`);
  });
  
  // Mensajes de chat
  socket.on('chat:message', (data) => {
    const { channelType, channelId, message } = data || {};
    if (!channelType || !message) return;
    
    const chatMessage = {
      id: uuidv4(),
      userId,
      username: socket.user?.user_metadata?.username || 'Anónimo',
      avatarUrl: socket.user?.user_metadata?.avatar_url,
      message,
      timestamp: new Date().toISOString()
    };
    
    // Enviar mensaje al canal correspondiente
    switch (channelType) {
      case 'game':
        if (channelId) {
          chatNotifications.newGameMessage(channelId, chatMessage);
          logger.info(`Mensaje en partida ${channelId} de ${userId}: ${message.substring(0, 30)}...`);
        }
        break;
        
      case 'tournament':
        if (channelId) {
          chatNotifications.newTournamentMessage(channelId, chatMessage);
          logger.info(`Mensaje en torneo ${channelId} de ${userId}: ${message.substring(0, 30)}...`);
        }
        break;
        
      case 'global':
        chatNotifications.newGlobalMessage(chatMessage);
        logger.info(`Mensaje global de ${userId}: ${message.substring(0, 30)}...`);
        break;
    }
  });
  
  // Notificación de usuario escribiendo
  socket.on('chat:typing', (data) => {
    const { channelType, channelId } = data || {};
    if (!channelType) return;
    
    chatNotifications.userTyping(userId, channelType === 'game' ? channelId : null, channelType === 'tournament' ? channelId : null);
  });
  
  // Manejar desconexión
  socket.on('disconnect', (reason) => {
    logger.info(`Cliente desconectado: ${userId} (${socket.id}) - Razón: ${reason}`);
    
    // Notificar a las salas relevantes que el usuario se desconectó
    // (implementar según sea necesario)
  });
  
  // Manejo de errores
  socket.on('error', (error) => {
    logger.error(`Error en el socket ${socket.id}:`, error);
  });
});

// Iniciar servidor
const startServer = async () => {
  try {
    // Verificar conexión a Supabase (solo si está configurado)
    if (supabase) {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .limit(1);
        
      if (error) {
        logger.error('Error al conectar con Supabase:', error.message);
      } else {
        logger.info('Conexión exitosa a Supabase');
      }
    }
    
    // Iniciar servidor
    server.listen(config.port, config.host, () => {
      logger.info(`🚀 Servidor ejecutándose en http://${config.host}:${config.port}`);
      logger.info(`📦 Modo: ${config.env}`);
      logger.info(`🛣️  Ruta base de la API: ${config.api.prefix}`);
      logger.info(`♟️  AjedrezTorns 1.8 Backend - Listo para partidas!`);
    });
  } catch (error) {
    logger.error('Error al iniciar el servidor:', error);
    process.exit(1);
  }
};

// Manejar cierre limpio del servidor
const exitHandler = () => {
  if (server) {
    server.close(() => {
      logger.info('Servidor cerrado');
      process.exit(1);
    });
  } else {
    process.exit(1);
  }
};

const unexpectedErrorHandler = (error) => {
  logger.error('Error no manejado:', error);
  exitHandler();
};

process.on('uncaughtException', unexpectedErrorHandler);
process.on('unhandledRejection', unexpectedErrorHandler);
process.on('SIGTERM', () => {
  logger.info('SIGTERM recibido');
  if (server) {
    server.close();
  }
});

// Iniciar la aplicación
startServer();

export { app, server, io, supabase };
