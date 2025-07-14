import './styles/style.css';
import './styles/style.less';
import './styles/style.scss';


const app = document.getElementById('app');

if (app) {
  const heading = document.createElement('h1');
  heading.textContent = 'Webpack!';
  app.appendChild(heading);


  const paragraph = document.createElement('p');
  paragraph.textContent = 'Hello from TypeScript!';
  app.appendChild(paragraph);
}
