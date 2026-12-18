import { createBrowserRouter } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import PublicLayout from '../layouts/PublicLayout';
import DashboardLayout from '../layouts/DashboardLayout';
import ProtectedRoute from './ProtectedRoute';
import Home from '../pages/Home';
import NotFound from '../pages/NotFound';

export const buildRouter = (firstVisit) => createBrowserRouter([
  {
    element: <PublicLayout firstVisit={firstVisit} />,
    children: [
      { path: ROUTES.home, element: <Home /> },
      { path: ROUTES.register, lazy: () => import('../pages/Register').then((m) => ({ Component: m.default })) },
      { path: ROUTES.verifyEmail, lazy: () => import('../pages/VerifyEmail').then((m) => ({ Component: m.default })) },
      { path: ROUTES.login, lazy: () => import('../pages/Login').then((m) => ({ Component: m.default })) },
      { path: ROUTES.browse, lazy: () => import('../pages/BrowseMatches').then((m) => ({ Component: m.default })) },
      { path: ROUTES.profile(), lazy: () => import('../pages/ProfileDetails').then((m) => ({ Component: m.default })) },
      { path: ROUTES.plans, lazy: () => import('../pages/MembershipPlans').then((m) => ({ Component: m.default })) },
      { path: ROUTES.about, lazy: () => import('../pages/About').then((m) => ({ Component: m.default })) },
      { path: ROUTES.contact, lazy: () => import('../pages/Contact').then((m) => ({ Component: m.default })) },
      { path: ROUTES.faq, lazy: () => import('../pages/FAQ').then((m) => ({ Component: m.default })) },
      { path: ROUTES.privacy, lazy: () => import('../pages/legal/PrivacyPolicy').then((m) => ({ Component: m.default })) },
      { path: ROUTES.terms, lazy: () => import('../pages/legal/Terms').then((m) => ({ Component: m.default })) },
      { element: <ProtectedRoute />, children: [{ path: ROUTES.createProfile, lazy: () => import('../pages/CreateProfile').then((m) => ({ Component: m.default })) }] },
      { path: '*', element: <NotFound /> },
    ],
  },
  {
    element: <ProtectedRoute />,
    children: [{
      element: <DashboardLayout />,
      children: [
        { path: ROUTES.dashboard, lazy: () => import('../pages/dashboard/Dashboard').then((m) => ({ Component: m.default })) },
        { path: ROUTES.myProfile, lazy: () => import('../pages/dashboard/MyProfile').then((m) => ({ Component: m.default })) },
        { path: ROUTES.editProfile, lazy: () => import('../pages/dashboard/EditProfile').then((m) => ({ Component: m.default })) },
        { path: ROUTES.myMatches, lazy: () => import('../pages/dashboard/MyMatches').then((m) => ({ Component: m.default })) },
        { path: ROUTES.shortlisted, lazy: () => import('../pages/dashboard/Shortlisted').then((m) => ({ Component: m.default })) },
        { path: ROUTES.interests, lazy: () => import('../pages/dashboard/Interests').then((m) => ({ Component: m.default })) },
        { path: ROUTES.settings, lazy: () => import('../pages/dashboard/AccountSettings').then((m) => ({ Component: m.default })) },
      ],
    }],
  },
]);
