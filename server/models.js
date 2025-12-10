const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  image: String,
  name: String,
  description: String,
});

const clientSchema = new mongoose.Schema({
  image: String,
  name: String,
  description: String,
  designation: String,
});

const contactSchema = new mongoose.Schema({
  name: String,
  email: String,
  mobile: String,
  city: String,
});

const subscriberSchema = new mongoose.Schema({
  email: String,
});

const Project = mongoose.model('Project', projectSchema);
const Client = mongoose.model('Client', clientSchema);
const Contact = mongoose.model('Contact', contactSchema);
const Subscriber = mongoose.model('Subscriber', subscriberSchema);

module.exports = { Project, Client, Contact, Subscriber };
