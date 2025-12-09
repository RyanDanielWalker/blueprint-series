const eventsData = require('./events.json');

function getAllEvents() {
  return eventsData;
}

function getEventById(id) {
  return eventsData.find(event => event.id === id);
}

module.exports = {
  getAllEvents,
  getEventById
};