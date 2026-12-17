import './App.css'
import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Users from './pages/Users'
import User from './pages/User'
import { Routes, Route, Link, NavLink } from "react-router";

function App() {

  return (
    <>
      <h1>React Router Intro</h1>

      <Link to="/">Home</Link>{' '}
      <Link to="/about">About</Link>{' '}
      <Link to="/contact">Contact</Link>{' '}
      <Link to="/users">Users</Link>

      {/* <NavLink 
        to="/"
        className={({ isActive }) =>
          isActive ? "active" : "inactive"
        }
      >Home</NavLink>{' '}
      <NavLink 
        to="/about"
        className={({ isActive }) =>
          isActive ? "active" : "inactive"
        }
      >About</NavLink>{' '}
      <NavLink 
        to="/contact"
        className={({ isActive }) =>
          isActive ? "active" : "inactive"
        }
      >Contact</NavLink> */}

      <hr />

      <Routes>
        <Route 
          path="/" 
          element={<Home />} 
        />
        <Route 
          path="/about" 
          element={<About />} 
        />
        <Route 
          path="/contact" 
          element={<Contact />} 
        />
        <Route 
          path="/users" 
          element={<Users />} 
        />
        <Route 
          path="/users/:username" 
          element={<User />} 
        />
      </Routes>
    </>
  )
}

export default App

/*
  # React Router:
    - Library for routing in React
    - Documentation: https://reactrouter.com/
    - Install: npm i react-router 

    - Routing: Showing different pages based on the URL
      - Eg.:
        - / : <Home />
        - /about : <About />
        - /contact : <Contact />
      
    - Why React Router?
      - React is a UI Library
      - Routing is not a part of React's core responsibility
      - Therefore, Routing is provided through a third-party library 'react-router

    - How routing works in React
      - React applications are SPAs (Single Page Applications)
      - Browser loads a single HTML page
      - React Router changes Components based on the URL without reloading the page

    - 'react-router' library has 3 components:
      - BrowserRouter
        - Is like a "Routing Container"
        - Enables routing in React applications
        - Should wrap the complete <App /> Component
      - Routes
        - Is like 'Route Matcher' (switch between routes)
        - Container for all Route Components
        - Searched for the matching Route based on teh current URL
      - Route
        - Defines which Component to render based on the current URL
        - 2 props:
          1. path: The path of the URL
          2. element: The Component to render
      - Link
        - Alternative to 'anchor' tag provided by React Router which does routing without reloading the page
        - 'to' prop: Like 'href' attribute of an anchor tag in HTML
      - NavLink
        - Similar to Link, but adds styling when the link is active (best for navigation links)

      - Dynamic Segments: We can add a dynamic segment to a Route path using ':' followed by parameter to make a Route dynamic, i.e, a single route is now capable of handling multiple paths that match the same pattern.
        - Syntax: <Route path="/users/:username" element={<User />} />
        - Example:
          /users/john123 : <User /> with username = john123
          /users/jane456 : <User /> with username = jane456
          /users/mike789 : <User /> with username = mike789

        - useParams() hook: Access the dynamic segment values in the rendered Component
         - Syntax: const { username } = useParams()


*/
