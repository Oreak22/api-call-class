import React, { useEffect, useState } from "react";
import axios from "axios";
import { Route, Routes } from "react-router-dom";
import Table from "./page/Table";
import Signup from "./page/Signup";

const App = () => {
  return (
    <Routes>
      <Route path="/table" element={<Table />} />
      <Route path="/signup" element={<Signup />} />
    </Routes>
  );
};

export default App;

// assignment: because you are now a fullstack dev, you can now work with both frontend and backend project/app
// create a new project using vite pwa, for a company that wants to manage its employees, get their email, phone number, address, full name, next of kin etc, and also their role in the company and their salary. now you are to create a working sign up and sign in page, a dashboard for each user displaying only a specific registered employee data (i want a very nice ui not some skeleton ui, thank you) use dynamic routing to achieve this (both on the client side and the server side get the specific employee dynamically), and a page to get all registered employees with the option to delete and edit each emplyee record, a page to edit a specific employee (again, handle this dynamically).. you are now a senior dev, i believe in you. HAPPY CODING

// PS: 1) if you do not do it before the next frontend class on monday, it will be your class assignment when we meet next monday, so if i were you i'll do it as an assignment. we've got plenty of time to complete it. again i believe in ya.... (smiley face!, smiley face!!, smiley face!!!).
// 2) Just incase it was not clear, this is a frontend and backend project (a fullstack app).
// 3) Using AI is not the problem, so long as you understand what had been done and you are confident you can be able to replicate it, bacause one or two lucky fellows will get the chance to work us through how they do the the work (it could be you, it is definiely not me.... serving you a side-eyes now). But try as much as possible to do it yourself with minimal AI assistance... Thank you and see you in the next class.

//HAPPY CODING
//HAPPY CODING
//HAPPY CODING
//HAPPY CODING
//HAPPY CODING
//HAPPY CODING
