const express = require('express');
const { Project, Client, Contact, Subscriber } = require('./models');
const router = express.Router();

// Projects
router.get('/projects', async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

router.post('/projects', async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

// Clients
router.get('/clients', async (req, res) => {
  const clients = await Client.find();
  res.json(clients);
});

router.post('/clients', async (req, res) => {
  const client = new Client(req.body);
  await client.save();
  res.json(client);
});

// Contact
router.post('/contact', async (req, res) => {
  const contact = new Contact(req.body);
  await contact.save();
  res.json(contact);
});

router.get('/contact', async (req, res) => {
  const contacts = await Contact.find();
  res.json(contacts);
});

// Subscribe
router.post('/subscribe', async (req, res) => {
  const subscriber = new Subscriber(req.body);
  await subscriber.save();
  res.json(subscriber);
});

router.get('/subscribe', async (req, res) => {
  const subscribers = await Subscriber.find();
  res.json(subscribers);
});

module.exports = router;
