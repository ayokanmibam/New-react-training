
import { createBrowserRouter } from "react-router-dom";
import {ContactLayout} from "../PageLayout/ContactLayout"
import { HomePageLayout } from "../PageLayout/HomePageLayout";
import { Contact } from "../pages/contact/Contact";
import { HomeComponent } from "../pages/home/HomeComponent";
import { SigninLayout } from "../PageLayout/SigninLayout";
import { Signin } from "../pages/auth/Signin";





export const elements = createBrowserRouter([
    {
        path: "/",
        element: <HomePageLayout />,
        children: [
            {
                index: true,
                element: <HomeComponent />
            }
        ]
    },
     {
        path: "/Contact",
        element: <ContactLayout />,
        children: [
            {
                index: true,
                element: <Contact />
            }
        ]
    },
     {
        path: "/Signin",
        element: <SigninLayout />,
        children: [
            {
                index: true,
                element: <Signin />
            }
        ]
    },
]);