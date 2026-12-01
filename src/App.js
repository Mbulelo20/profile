import {BrowserRouter as Router} from "react-router-dom";
import {useEffect, useState} from "react"
import Navbar from './Navbar'
import Home from './Page/Home'
import About from './Page/About';
import MyStack from './Page/MyStack'
import MyWork from './Page/MyWork'
import Testimonials from './Page/Testimonials'
import ContactPage from './Page/ContactPage'


function App() {
  const [msg, setMsg] = useState('')
  useEffect(() => {
    setMsg('Someone viewed your site');
  }, [])
  return (
    <Router>
      <div className="App">
        <Navbar />
        <div id="home" className="body">
          <Home />
        </div>
        <div id="aboutme" className="body">
          <About />
        </div>
        <div id="stack" className="body">
          <MyStack/>
        </div>
        <div id="mywork" className="body">
          <MyWork/>
        </div>
        <div id="testimonials" className="body">
          <Testimonials/>
        </div>
        <div className="body">
          <ContactPage msg={msg}/>
        </div>
      </div>
    </Router>
  );
}

export default App;
