import { createRouter, createRoute, createRootRoute, RouterProvider, Outlet } from '@tanstack/react-router';
import BandListPage from './pages/BandListPage';
import BandDetailPage from './pages/BandDetailPage';
import BookingFormPage from './pages/BookingFormPage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import AdminBookingsPage from './pages/AdminBookingsPage';
import Layout from './components/Layout';

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: BandListPage,
});

const bandDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/band/$bandId',
  component: BandDetailPage,
});

const bookingFormRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking/$bandId',
  component: BookingFormPage,
});

const bookingConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking/confirmation',
  component: BookingConfirmationPage,
});

const adminBookingsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/admin/bookings',
  component: AdminBookingsPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  bandDetailRoute,
  bookingFormRoute,
  bookingConfirmationRoute,
  adminBookingsRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
