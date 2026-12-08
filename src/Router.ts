import { createBrowserRouter } from "react-router";
import RootLayout from "./RootLayout";
import Home from "./Pages/Home";
import Properties from "./Feauture/Properties";
import WhyChooseUs from "./Feauture/WhyChooseUs";
import Aboutus from "./Feauture/Aboutus";
import Contact from "./Feauture/ContactUs";
import Hero from "./Feauture/Hero";

export const router =createBrowserRouter([
  {
    path: "/",
    Component:RootLayout ,
    children: [
      { index: true, Component: Home},
        {path:'/home',Component:Hero},
      {path:'/property',Component:Properties},
            {path:'/project',Component:WhyChooseUs},
                  {path:'/aboutus',Component:Aboutus},
                        {path:'/contact',Component:Contact},





    

    ],
  },
]);