//   import { useState } from "react";

// function ContactComp() {
//   //Imporant to take state for input field
//   const [name,setName]=useState("");
//   const[errname,setErrname]=useState("");
//    const [email,setEmail]=useState("");
//     const[erremail,setErremail]=useState("");
//    const [number,setNumber]=useState("");
//    const [errnumber, setErrnumber] = useState("");
//    const [subject, setSubject] = useState("");

//  const [message, setMessage] = useState("");
//   //  const handleContactUs = async()=>{};
//    const nameRegex = /^[A-Za-z][A-Za-z ]{2,49}$/;
//   const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
//   const phoneRegex = /^[6-9]\d{9}$/;
//    function handleContactUs(){
//     setErrname("");
//     setErremail("");
//     if(!nameRegex.test(name)){
//       setErrname("This field is required");
//       return false;
//     } 
//     if(!emailRegex.test(email)){
//       setErremail("This field is required");
//       return false;
//     }
//     if(!phoneRegex.test(number)){
//       setErrnumber("This field is required")
//       return false;
//     }
//     else{
//       alert("ok ok");
//     }

//   }

 
   
//   return (
//     <div>
//       <div className="iner_banner">
//         <div className="container">
//           <h5>Contact Us</h5>
//         </div>
//       </div>
//       <div className="iq_content_wrap">
//         <section className="contact-us-section">
//           <div className="container">
//             <div className="row">
//               <div className="col-md-8 col-sm-8">
//                 <div className="iq_heading_1 text-left">
//                   <h4>
//                     Send <span>Message</span>
//                   </h4>
//                 </div>

                
//                   <div className="row">
//                     <div className="col-md-6">
//                       <span style={{color:"red"}}>{errname}</span>
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Your Name"
//                         onChange={(e)=>{
//                           setName(e.target.value);
//                         }}
//                         value={name}
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <span style={{color:"red"}}>{erremail}</span>
//                       <input
//                         type="email"
//                         className="form-control"
//                         placeholder="Email Address"
//                         onChange={(e)=>{
//                           setEmail(e.target.value)
//                         }}
//                         value={email}
//                       />
//                     </div>

//                     <div className="col-md-6">
//                        <span style={{ color: "red" }}>{errnumber}</span>
//                       <input
//                         type="number"
//                         className="form-control"
//                         placeholder="Phone Number"
//                         onChange={(e)=>{
//                           setNumber(e.target.value)
//                         }}
//                         value={number}
//                       />
//                     </div>

//                     <div className="col-md-6">
//                       <input
//                         type="text"
//                         className="form-control"
//                         placeholder="Subject"
//                       />
//                     </div>

//                     <div className="col-md-12">
//                       <textarea
//                         className="form-control"
//                         rows="6"
//                         placeholder="Your Message"
//                         onChange={(e)=>{
//                           setMessage(e.target.value)
//                         }}
                       
//                       >{message}</textarea>
//                     </div>

//                     <div className="col-md-12">
//                        <button onClick={handleContactUs} className="iq_link_1">
//                         Send Message
//                       </button>
//                     </div>
//                   </div>
                
//               </div>

//               <div className="col-md-4 col-sm-4">
//                 <div className="contact-info">
//                   <div className="iq_heading_1 text-left">
//                     <h4>
//                       Contact <span>Info</span>
//                     </h4>
//                   </div>

//                   <p>We'd love to hear from you. Feel free to contact us.</p>

//                   <ul className="list-unstyled">
//                     <li>
//                       <i className="fa fa-map-marker"></i>
//                       <strong>Address</strong>
//                       <br />
//                       123 Education Street,
//                       <br />
//                       New Delhi, India
//                     </li>

//                     <li>
//                       <i className="fa fa-phone"></i>
//                       +91 9876543210
//                     </li>

//                     <li>
//                       <i className="fa fa-envelope"></i>
//                       info@education.com
//                     </li>

//                     <li>
//                       <i className="fa fa-clock-o"></i>
//                       Mon - Sat : 9:00 AM - 6:00 PM
//                     </li>
//                   </ul>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// }

// export default ContactComp;

import { useState } from "react";

function ContactComp() {
  const [name, setName] = useState("");
  const [errname, setErrname] = useState("");
  const [email, setEmail] = useState("");
  const [erremail, setErremail] = useState("");
  const [number, setNumber] = useState("");
  const [errnumber, setErrnumber] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const nameRegex = /^[A-Za-z][A-Za-z ]{2,49}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[A-Za-z]{2,}$/;
  const phoneRegex = /^[6-9]\d{9}$/;
  const handleContactUs = async () => {
    setErrname("");
    setErremail("");
    if (!nameRegex.test(name)) {
      setErrname("This field is required!");
      return false;
    }
    if (!emailRegex.test(email)) {
      setErremail("This field is required!");
      return false;
    }
    if (!phoneRegex.test(number)) {
      setErrnumber("This field is required!");
      return false;
    } else {
      alert("ok ok");

      // try 
      // {
      //   const response = await fetch("http://localhost:4000/api/contact", {
      //     method: "POST",
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //     body: JSON.stringify({
      //       name: name,
      //       email: email,
      //       number: number,
      //       subject: subject,
      //       message: message,
      //     }),
      //   });

      //   const result = await response.json();

      //   console.log(result);
      //   alert(result.message);
      //  } catch (error) {
      //   console.error("Error:", error);
      // }
      try {
  const response = await fetch("http://localhost:4000/api/contact", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: name,
      email: email,
      mobile: number,
      message: message,
    }),
  });

  const result = await response.json();

  console.log(result);
  alert(result.message);
} catch (error) {
  console.error("Error:", error);
}
    }
  };
  return (
    <div>
      <div className="iner_banner">
        <div className="container">
          <h5>Contact Us</h5>
        </div>
      </div>
      <div className="iq_content_wrap">
        <section className="contact-us-section">
          <div className="container">
            <div className="row">
              <div className="col-md-8 col-sm-8">
                <div className="iq_heading_1 text-left">
                  <h4>
                    Send <span>Message</span>
                  </h4>
                </div>

                <div className="row">
                  <div className="col-md-6">
                    <span style={{ color: "red" }}>{errname}</span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Your Name"
                      onChange={(e) => {
                        setName(e.target.value);
                      }}
                      value={name}
                    />
                  </div>

                  <div className="col-md-6">
                    <span style={{ color: "red" }}>{erremail}</span>
                    <input
                      type="email"
                      className="form-control"
                      placeholder="Email Address"
                      onChange={(e) => setEmail(e.target.value)}
                      value={email}
                    />
                  </div>

                  <div className="col-md-6">
                    <span style={{ color: "red" }}>{errnumber}</span>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Phone Number"
                      value={number}
                      onChange={(e) => {
                        setNumber(e.target.value);
                      }}
                    />
                  </div>

                  <div className="col-md-6">
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                    />
                  </div>

                  <div className="col-md-12">
                    <textarea
                      className="form-control"
                      rows="6"
                      placeholder="Your Message"
                      onChange={(e) => {
                        setMessage(e.target.value);
                      }}
                    >
                      {message}
                    </textarea>
                  </div>

                  <div className="col-md-12">
                    <button onClick={handleContactUs} className="iq_link_1">
                      Send Message
                    </button>
                  </div>
                </div>
              </div>

              <div className="col-md-4 col-sm-4">
                <div className="contact-info">
                  <div className="iq_heading_1 text-left">
                    <h4>
                      Contact <span>Info</span>
                    </h4>
                  </div>

                  <p>We'd love to hear from you. Feel free to contact us.</p>

                  <ul className="list-unstyled">
                    <li>
                      <i className="fa fa-map-marker"></i>
                      <strong>Address</strong>
                      <br />
                      123 Education Street,
                      <br />
                      New Delhi, India
                    </li>

                    <li>
                      <i className="fa fa-phone"></i>
                      +91 9876543210
                    </li>

                    <li>
                      <i className="fa fa-envelope"></i>
                      info@education.com
                    </li>

                    <li>
                      <i className="fa fa-clock-o"></i>
                      Mon - Sat : 9:00 AM - 6:00 PM
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ContactComp;