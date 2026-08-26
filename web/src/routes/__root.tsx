import { createRootRoute, Outlet } from '@tanstack/react-router'
import { AppShell } from '../components/AppShell'
import Footer from '@/components/Footer'


export const Route = createRootRoute({
  component: () => (
    <AppShell>
      <Outlet />
      <Footer />
    </AppShell>
  ),
})
