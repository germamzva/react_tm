import React from "react";

// template
import Footer from "./template/Footer";
import Header from "./template/Header";
import { ContentRoutes } from "./routes/content_routes";

function App() {
  return (
    <React.Fragment>
      <Header />
      <div className="my-10 container mx-auto px-25">
        <ContentRoutes />
      </div>
      {/* <Footer /> */}
    </React.Fragment>
  );
}

export default App;
