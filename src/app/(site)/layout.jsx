import Header from "@/components/common/Header";
import React from "react";
import AOSInit from "../aos-client-init";
import Footer from "@/components/common/Footer";

const userLayout = ({ children }) => {
  return (
    <div>
      <Header />
      {/* <AOSInit /> */}
      {children}
      <Footer />
    </div>
  );
};

export default userLayout;
