import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Home from '../pages/Home';
import Register from '../pages/Register';
import Login from '../pages/Login';
import BrowseMatches from '../pages/BrowseMatches';
import ProfileDetails from '../pages/ProfileDetails';
import CreateProfile from '../pages/CreateProfile';
import MembershipPlans from '../pages/MembershipPlans';
import About from '../pages/About';
import Contact from '../pages/Contact';
import FAQ from '../pages/FAQ';
import PrivacyPolicy from '../pages/legal/PrivacyPolicy';
import Terms from '../pages/legal/Terms';
import NotFound from '../pages/NotFound';
import Dashboard from '../pages/dashboard/Dashboard';
import MyProfile from '../pages/dashboard/MyProfile';
import EditProfile from '../pages/dashboard/EditProfile';
import MyMatches from '../pages/dashboard/MyMatches';
import Shortlisted from '../pages/dashboard/Shortlisted';
import Interests from '../pages/dashboard/Interests';
import AccountSettings from '../pages/dashboard/AccountSettings';

export const buildRouter = (firstVisit) => createBrowserRouter([
  {
    element: <PublicLayout firstVisit={firstVisit} />,
    children: [
      { path: ROUTES.home, element: <Home /> },
      { path: ROUTES.register, element: <Register /> },
      { path: ROUTES.login, element: <Login /> },
      { path: ROUTES.browse, element: <BrowseMatches /> },
      { path: ROUTES.profile(), element: <ProfileDetails /> },
      { path: ROUTES.plans, element: <MembershipPlans /> },
      { path: ROUTES.about, element: <About /> },
      { path: ROUTES.contact, element: <Contact /> },
      { path: ROUTES.faq, element: <FAQ /> },
      { path: ROUTES.privacy, element: <PrivacyPolicy /> },
      { path: ROUTES.terms, element: <Terms /> },
      { element: <ProtectedRoute />, children: [{ path: ROUTES.createProfile, element: <CreateProfile /> }] },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [{
      element: <DashboardLayout />,
      children: [
        { path: ROUTES.dashboard, element: <Dashboard /> },
        { path: ROUTES.myProfile, element: <MyProfile /> },
        { path: ROUTES.editProfile, element: <EditProfile /> },
        { path: ROUTES.myMatches, element: <MyMatches /> },
        { path: ROUTES.shortlisted, element: <Shortlisted /> },
        { path: ROUTES.interests, element: <Interests /> },
        { path: ROUTES.settings, element: <AccountSettings /> },
      ],
    }],
  },
]);
