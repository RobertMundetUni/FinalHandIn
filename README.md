# FinalHandIn — Cassà de la Selva Visitor App
Is a multi-page React application that promotes Cassà de la Selva with a consistent layout (fixed Navbar + Footer) and four main sections: Home, Activities, Culture, and Multimedia. Navigation is handled with React Router so the user can move between pages without reloading.
Repository: https://github.com/RobertMundetUni/FinalHandIn

## Overview
- Home: full-screen hero image + town highlights + upcoming events
- Activities: browse activities and build a simple itinerary using a cart/planner
- Culture: cultural blocks with expandable text + a modal calendar button
- Multimedia: video, audio guide, and an image gallery to compare different edits of the same photo

## Features
### Global layout
- Fixed Navbar (site name links to Google Maps + menu links)
- Persistent Footer with a short description, quick links, and contact/social info
- Responsive layout using TailwindCSS
- Animations using Framer Motion
### Home
- Full-screen image of Cassà de la Selva with call-to-action button
- Our Town section with 3 highlight cards:
  - Nature & Cork
  - Land of Musicians
  - Heritage
- Upcoming events block with event cards
### Activities
- Activities generated from a data file "activities.js", easy to add new activities without changing the layout code
- Cart/planner features:
  - Add/remove activities
  - Change quantities
  - Clear the plan
  - Live-updated estimated total price
- Shared state managed with React Context
### Culture
- Cultural content displayed in blocks (image + text)
- Read more / Read less expandable descriptions
- Button that opens a modal calendar to browse cultural events
### Multimedia
- Video player (edited video in 3 parts: The village, cork industry, Fairs and festivals)
- Audio guide (edited track with background music + narrated voice)
- Image gallery that lets users compare different edited versions of the same image


## Prerequisites
Before running the project, make sure you have:

- Node.js (includes npm)
- A web browser
- Git to clone the repository


## How to Run Locally

Clone the repository
- git clone https://github.com/RobertMundetUni/FinalHandIn.git

Go into the project folder
- cd FinalHandIn

Install dependencies
- npm install

Start the development server
- npm start

The application will open in the browser at:
- http://localhost:3000.
