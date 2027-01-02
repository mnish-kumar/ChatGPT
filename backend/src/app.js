const cookieParser = require('cookie-parser');
const express = require('express');
const cors = require('cors');
const compression = require('compression');
const helmet = require('helmet');
const passport = require('./config/passport');

/* Importing Routes */
const authRouter = require('../src/routes/auth.route');
const chatRoute = require('../src/routes/chat.route');
const orderRoute = require('../src/routes/order.route');
const paymentRoute = require('../src/routes/payment.route');
const twoFA_Route = require('../src/routes/2FA.route');
const resetPasswordRoute = require('../src/routes/resetPassword.route');
const resumeRoute = require('../src/routes/resume.route');
const rateLimiter = require('./middlewares/rateLimiter.middleware');

require('../src/crons/crons.PlanExpiry');

const app = express();

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" }, // OAuth redirects ke liye
}));

app.set('trust proxy', 1);


const allowedOrigins = (process.env.FRONTEND_URL || "")
                                                      .split(",")
                                                      .map((value) => value.trim())
                                                      .filter(Boolean)
                                                      .map((value) => {
                                                        try {
                                                          return new URL(value).origin;
                                                        } catch {
                                                          throw new Error(`Invalid FRONTEND_URL: ${value}`);
                                                        }
                                                      });

const corsOptions = {
  origin: (origin, callback) => {
    if (!origin) return callback(null, true);

    if (allowedOrigins.length === 0) {
      return callback(new Error("CORS: FRONTEND_URL not configured"), false);
    }

    let normalizedOrigin;
    try {
      normalizedOrigin = new URL(origin).origin;
    } catch {
      return callback(new Error("CORS: Invalid origin"));
    } 

    if (allowedOrigins.includes(normalizedOrigin)) {
      return callback(null, true);
    }

    return callback(new Error("CORS: Origin not allowed"));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());
app.use(rateLimiter.globalAPIRateLimiter);

// Health check endpoint
app.get("/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "Server health check passed",
    timestamp: new Date().toISOString(),
  });
});

/* Routes */
app.use('/api/v1/auth', authRouter);
app.use('/api/v1/chat', compression(), chatRoute);
app.use('/api/v1/orders', orderRoute);
app.use('/api/v1/payment', paymentRoute);
app.use('/api/v1/auth/2fa', twoFA_Route);
app.use('/api/v1/auth', resetPasswordRoute);
app.use('/api/v1/resume', resumeRoute);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API endpoint not found",
  });
});

module.exports = app;