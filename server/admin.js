const AdminJS = require('adminjs');
const AdminJSExpress = require('@adminjs/express');
const AdminJSMongoose = require('@adminjs/mongoose');
const crypto = require('crypto');

const Product = require('./models/Product');
const User = require('./models/User');
const Order = require('./models/Order');

AdminJS.registerAdapter(AdminJSMongoose);

const admin = new AdminJS({
  resources: [Product, User, Order],
  rootPath: '/admin',
});

// Ensure cookiePassword is at least 32 bytes: derive SHA-256 hex from SESSION_SECRET (or a fallback)
const rawSecret = process.env.SESSION_SECRET || 'dev-adminjs-session-secret';
const cookiePassword = crypto.createHash('sha256').update(rawSecret).digest('hex');

const router = AdminJSExpress.buildAuthenticatedRouter(
  admin,
  {
    authenticate: async (email, password) => {
      try {
        console.log(`[admin] login attempt: ${email}`);
        const ok = email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD;
        console.log(`[admin] auth ${ok ? 'succeeded' : 'failed'} for: ${email}`);
        if (ok) return { email };
        return null;
      } catch (err) {
        console.error('[admin] authentication error', err);
        return null;
      }
    },
    cookieName: 'adminjs',
    cookiePassword,
  },
  null,
  {
    resave: false,
    saveUninitialized: true,
  }
);

module.exports = { admin, adminRouter: router };
