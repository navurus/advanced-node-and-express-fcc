'use strict';
require('dotenv').config();

const express = require('express');
const fccTesting = require('./freeCodeCamp/fcctesting.js');
const app = express();
const session = require('express-session');
const passport = require('passport');
const http = require('http').createServer(app);
const io = require('socket.io')(http);

let sessionConfig = {
  secret: process.env.SESSION_SECRET || 'default-secret',
  resave: true,
  saveUninitialized: true,
  cookie: { secure: false }
};

app.set('view engine', 'pug')

app.use(session(sessionConfig));

app.use(passport.initialize());
app.use(passport.session());

app.use('/public', express.static(process.cwd() + '/public'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

fccTesting(app);

app.route('/').get((req, res) => {
  res.render('pug/index', { 
    title: 'FCC Advanced Node and Express', 
    message: 'Welcome to the demo page',
    showLogin: true,
    showRegistration: true,
    showSocialAuth: false
  });
});

app.route('/profile').get((req, res) => {
  res.render('pug/profile', { username: 'Demo User' });
});

app.route('/chat').get((req, res) => {
  res.render('pug/chat', { user: { name: 'Demo User' } });
});

let currentUsers = 0;
io.on('connection', socket => {
  ++currentUsers;
  io.emit('user', {
    name: 'Anonymous',
    currentUsers,
    connected: true
  });
  socket.on('chat message', (message) => {
    io.emit('chat message', { name: 'Anonymous', message });
  });
  console.log('A user connected');
  socket.on('disconnect', () => {
    --currentUsers;
    io.emit('user', {
      name: 'Anonymous',
      currentUsers,
      connected: false
    });
    console.log('A user disconnected');
  });
});

app.use((req, res, next) => {
  res.status(404)
    .type('text')
    .send('Not Found');
});

const PORT = process.env.PORT || 5000;
http.listen(PORT, '0.0.0.0', () => {
  console.log('Listening on port ' + PORT);
});
