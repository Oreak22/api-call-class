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
