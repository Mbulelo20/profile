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

  const getDeviceInfo = () => {
    const ua = navigator.userAgent;

    let browser = 'Unknown';

    if (ua.includes('Edg/')) browser = 'Microsoft Edge';
    else if (ua.includes('OPR/')) browser = 'Opera';
    else if (ua.includes('Chrome/')) browser = 'Google Chrome';
    else if (ua.includes('Firefox/')) browser = 'Firefox';
    else if (ua.includes('Safari/')) browser = 'Safari';

    let os = 'Unknown';

    if (ua.includes('Windows')) os = 'Windows';
    else if (ua.includes('Mac OS')) os = 'macOS';
    else if (ua.includes('Android')) os = 'Android';
    else if (/iPhone|iPad|iPod/.test(ua)) os = 'iOS';
    else if (ua.includes('Linux')) os = 'Linux';

    const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

    return { browser, os, timezone };
  };

  const device = getDeviceInfo();


  const templateParams = {
    name: 'Mbulelo',
    email: 'visitor@email.com',
    message: `
      Someone just visited your portfolio!

      Date & Time: ${new Date().toLocaleString('en-ZA', {
      timeZone: 'Africa/Johannesburg'
      })}

      VISITOR INFORMATION
      -------------------
      Browser: ${device.browser}
      Operating System: ${device.os}
      Timezone: ${device.timezone}
    `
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