import './styles/style.css';
import logo from './assets/images/Webpack.svg';

const app = document.getElementById('app');

const heading = document.createElement('h1');
heading.textContent = 'Webpack!';

const image = document.createElement('img');
image.src = logo;
image.alt = 'Webpack Logo';
image.width = 200;



app.appendChild(heading);
app.appendChild(image);
app.appendChild(paragraph);
