import { createBrowserRouter } from "react-router-dom" 
import App from "../App"
import HOME from "../Pages/HOME/HOME"
import ABOUT from "../Pages/ABOUT/ABOUT"
import CONTACT from "../Pages/CONTACT/CONTACT"

const router = createBrowserRouter ([
    {
        path: '/',
        element: <App/>,
        children: [
            { index: true, element: <HOME/> },
            { path: 'ABOUT', element: <ABOUT/>},
            { path: 'CONTACT', element: <CONTACT/>}

        ]
    }
])
 
export default router
