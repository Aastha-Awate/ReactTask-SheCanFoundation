import "./App.css";
import img1 from "./assets/sample2.jpg";
import img2 from "./assets/sample3.jpg";
import logo from "./assets/logo.jpg";


import { FaInstagram, FaLinkedin } from "react-icons/fa";
import toast, { Toaster } from 'react-hot-toast';
const notify = () => toast('Thanks for joining us!');
function Header(){
  return (
    <>
   <div className="header">
    <div className="Logo">
     <img src={logo} alt="Logo" />
   <h3 style={{color:'#c2185b', fontSize: '20px'}}>She Can Foundation </h3>  
    </div> 
   
   <div className="NavBar">
    <a href="#home">Home</a>
    <a href="#about">About Us</a>
    <a href="#contact">Contact Us</a>
    </div>
   </div>
   </>

); } 

function Main(){ 
  return (
    <>
    <section id="home">
    <img src={img1} alt="Main Image" className="main-image" />
    <h1 style={{color:'#c2185b', margin:'5px'}}>Empowering Women , Transforming Lives</h1>
    <button onClick={notify} style={{backgroundColor:'#c2185b', color:'white', padding:'20px 20px', border:'none', borderRadius:'5px', cursor:'pointer',margin:'40px'}}>Join us in making a difference</button>
    <p style={{color: 'white'}}>Together, we can break down barriers and empower women. At She Can Foundation, we believe that if we all do our part, there is no challenge too great to overcome. Join us in our mission to create a world where every woman has the opportunity to thrive and succeed. At She Can Foundation, we are committed to creating positive change and empowering women in communities across the globe. By joining our team, you will have the opportunity to contribute your time, skills, and ideas to help make a real impact in the lives of women. Whether you are passionate about education, health, or providing support during times of crisis, there is a place for you on our team. Join us today and be a part of an organization that is dedicated to creating a more equitable society, one woman at a time</p>
    </section>

    
    <section id="about">
    <h2 style={{color:'#c2185b',marginTop:'10px'}}> <u>About Us</u></h2>
    <p style={{color: 'white'}}> We are She Can Foundation, a non-governmental organization registered under the Indian Society Act, 1860, dedicated to empowering women and creating a more equitable society. We provide support, resources, and training to women in communities across the globe, working closely with local organizations, governments, and communities to ensure that our programs are effective and sustainable. Through advocacy campaigns and initiatives, we raise awareness of women's issues. We rely on the support of individuals, corporations, and other organizations to achieve our vision. We believe that by working together, we can revolutionize society and create a better world for all.</p>
    <img src={img2} alt="About Image" className="about-image" />
    </section>
    </>
  );

} 

function Footer(){
   return ( 
    <section id="contact">
      <h3 style={{color:'#c2185b',marginTop:'10px'}}> <u>Contact Us</u></h3>
    <div className="social-icons">
     
      <a href="https://www.instagram.com/_shecanfoundation_" target="_blank" rel="noreferrer">
        <FaInstagram />
      </a>

      <a href="https://www.linkedin.com/company/shecanfoundation" target="_blank" rel="noreferrer">
        <FaLinkedin />
      </a>
    </div>
    <p>Email: president@shecanfoundation.org</p>
    
    <p>Contact: +91- 8283841830</p>
    </section>
  );
}


  function App() {
  return (
    <div> 
      <Toaster />
      <Header />
      
      <Main />
      <Footer />
    </div>
  );
}
export default App;

