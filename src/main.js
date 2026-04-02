import { Server } from './services/server/server.service.js'

Server.bootstrap({
    multiformat: true,
    loggerPerformance: true
})