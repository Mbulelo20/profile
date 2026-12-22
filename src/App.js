import { BrowserRouter as Router } from "react-router-dom";
import { useEffect } from "react";
import Navbar from './Navbar';
import Home from './Page/Home';
import About from './Page/About';
import MyStack from './Page/MyStack';
import MyWork from './Page/MyWork';
import Testimonials from './Page/Testimonials';
import ContactPage from './Page/ContactPage';
import emailjs from 'emailjs-com';

function App() {

  const visitTime = new Date().toLocaleString('en-ZA', {
    timeZone: 'Africa/Johannesburg',
    dateStyle: 'full',
    timeStyle: 'medium'
  });

  const templateParams = {
    name: 'Mbulelo',
    email: 'visitor@email.com',
    header: 'Portfolio Visit Notification',
    message: `Someone just visited your portfolio!\n\nDate & Time: ${visitTime}`
  };
  const sendEmail = () => {


    emailjs.send(
      'service_yp838v9',
      'template_f90yrci',
      templateParams,
      'user_gliSFWQT1Y7S20Cz3Dug6'
    )
    .then((result) => {
      console.log('SUCCESS:', result.text);
    })
    .catch((error) => {
      console.error('FAILED:', error);
    });
  };

  useEffect(() => {

    const appStarted = sessionStorage.getItem('appStarted');

    if (!appStarted) {
      sessionStorage.setItem('appStarted', 'true');
      sendEmail();
    }

  });

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div id="home" className="body"><Home /></div>
        <div id="aboutme" className="body"><About /></div>
        <div id="stack" className="body"><MyStack /></div>
        <div id="mywork" className="body"><MyWork /></div>
        <div id="testimonials" className="body"><Testimonials /></div>
        <div className="body"><ContactPage /></div>
      </div>
    </Router>
  );
}

export default App;