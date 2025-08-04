const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2507-FTB-ET-WEB-FT";
const RESOURCE = "/events";
const API = BASE + COHORT + RESOURCE;

let events = [];
let selectedEvent;

async function getEvents() {
  try {
    const response = await fetch(API);
    const data = await response.json();

    events = data.data;
    console.log(events);
  } catch (error) {
    console.error(error);
  }

  render();
}

async function getEvent(id) {
  try {
    const response = await fetch(API + `/${id}`);
    const data = await response.json();

    const event = data.data;
    selectedEvent = event;
  } catch (error) {
    console.error(error);
  }

  render();
}

function EventListItem(event) {
  const $li = document.createElement("li");
  const $aLink = document.createElement("a");
  $aLink.href = "#selected";
  $aLink.innerHTML = event.name;
  $aLink.addEventListener("click", (e) => {
    getEvent(event.id);
  });
  $li.append($aLink);

  return $li;
}

function EventList() {
  const $ul = document.createElement("ul");
  $ul.className = "lineup";

  for (let i = 0; i < events.length; i++) {
    const li = EventListItem(events[i]);
    $ul.append(li);
  }

  return $ul;
}

function EventDetails() {
  if (!selectedEvent) {
    const $p = document.createElement("p");
    $p.textContent = "Please select an artist to learn more.";
    return $p;
  }

  const $section = document.createElement("section");
  const $h3 = document.createElement("h3"); //name & id
  const $pDate = document.createElement("p"); //Date
  const $address = document.createElement("p"); //Address
  const $p = document.createElement("p"); //Description
  //Add rsvp's later.

  $section.className = "event";

  $h3.textContent = `${selectedEvent.name} #${selectedEvent.id}`;

  const parsedDate = selectedEvent.date.substring(0, 10);
  console.log(parsedDate);
  $pDate.textContent = parsedDate;

  $address.textContent = selectedEvent.location;
  $address.className = "address";

  $p.textContent = selectedEvent.description;

  $section.append($h3);
  $section.append($pDate);
  $section.append($address);
  $section.append($p);

  return $section;
}

function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML = `
    <h1>Party Planner</h1>
    <main>
      <section>
        <h2>Upcoming Parties</h2>
        <EventList></EventList>
      </section>
      <section id="selected">
        <h2>Party Details</h2>
        <EventDetails></EventDetails>
      </section>
    </main>
  `;
  $app.querySelector("EventList").replaceWith(EventList());
  $app.querySelector("EventDetails").replaceWith(EventDetails());
}

async function init() {
  await getEvents();
  render();
}

init();
