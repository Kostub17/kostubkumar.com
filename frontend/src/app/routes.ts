import { createBrowserRouter } from 'react-router';
import Root from './components/Root';
import Home from './components/Home';
import Resume from './components/Resume';
import Experience from './components/Experience';
import Education from './components/Education';
import Projects from './components/Projects';
import SideQuests from './components/SideQuests';
import Contact from './components/Contact';
import NotFound from './components/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: 'resume', Component: Resume },
      { path: 'experience', Component: Experience },
      { path: 'education', Component: Education },
      { path: 'projects', Component: Projects },
      { path: 'side-quests', Component: SideQuests },
      { path: 'contact', Component: Contact },
      { path: '*', Component: NotFound },
    ],
  },
]);
