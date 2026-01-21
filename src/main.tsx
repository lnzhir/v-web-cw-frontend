import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { App } from './app';


const root = document.getElementById('root') as HTMLElement;


root.style.flexDirection = `column`
root.style.display = `flex`
// root.style.minHeight = `${window.innerHeight}px`
root.style.minHeight = `100vh`

// function resizeBody() {
//   root.style.height = ``
//   if (root.clientHeight < window.innerHeight) {
//     root.style.height = `${window.innerHeight}px`
//   }
// }

//window.onresize = resizeBody
window.onresize = () => {}


ReactDOM.createRoot(root).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
  // <BrowserRouter>
  //   <App />
  // </BrowserRouter>
);

