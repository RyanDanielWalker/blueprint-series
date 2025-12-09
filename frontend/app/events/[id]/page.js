import Header from '../../../components/Header/Header';
import Hero from '../../../components/Hero/Hero';
import Introduction from '../../../components/Introduction/Introduction';
import Agenda from '../../../components/Agenda/Agenda';
import Speakers from '../../../components/Speakers/Speakers';
import EventDetails from '../../../components/EventDetails/EventDetails';
import FAQ from '../../../components/FAQ/FAQ';
import Footer from '../../../components/Footer/Footer';

async function getEvent(id) {
  const res = await fetch(`http://localhost:3001/api/events/${id}`, {
    cache: 'no-store'
  });
  
  if (!res.ok) {
    throw new Error('Failed to fetch event');
  }
  
  return res.json();
}

export default async function EventPage({ params }) {
  const event = await getEvent(params.id);
  
  return (
    <div>
      <Header />
      <Hero 
        title={event.title}
        date={event.date}
        location={event.location}
      />
      <Introduction 
        title={event.introduction.title}
        description={event.introduction.description}
      />
      <Agenda items={event.agenda} />
      <Speakers speakers={event.speakers} />
      <EventDetails 
        introTitle={event.eventDetails.introTitle}
        introDescription={event.eventDetails.introDescription}
        pastEventsTitle={event.eventDetails.pastEventsTitle}
        pastEventsImages={event.eventDetails.pastEventsImages}
      />
      <FAQ faqs={event.faqs} />
      <Footer />
    </div>
  );
}