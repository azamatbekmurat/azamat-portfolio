// import React from "react";
// import { Header } from "./components/layout/Header";
// import { Footer } from "./components/layout/Footer";
// import { Hero } from "./sections/Hero";
// import { About } from "./sections/About";
// import { Experience } from "./sections/Experience";
// import { Projects } from "./sections/Projects";
// import { Contact } from "./sections/Contact";
// import { MY_IMAGE } from "./data/site";
// import "./styles.css";

// export default function App() {
//   return (
//     <div className="app">
//       <Header />
//       <main>
//         <Hero myImage={MY_IMAGE} />
//         <About />
//         <Experience />
//         <Projects />
//         <Contact />
//       </main>
//       <Footer />
//     </div>
//   );
// }

import React from "react";
import "./styles.css";

export default function App() {
  return (
    <div className="app">
      <header className="header">
        <div className="container header__bar">
          <a href="#home" className="brand">
            Azamat Bekmuratov
          </a>
        </div>
      </header>
      <main className="section container">
        <h1>It builds 🎉</h1>
        <p>If you can see this, the App import is fixed.</p>
      </main>
    </div>
  );
}
//
