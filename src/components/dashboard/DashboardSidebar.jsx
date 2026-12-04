import {
  Bell,
  Briefcase,
  Envelope,
  Gear,
  House,
  LayoutSideContentLeft,
  Magnifier,
  Person,
  Plus,
} from '@gravity-ui/icons'
import { Button, Drawer } from '@heroui/react'
import Link from 'next/link'

export function DashboardSidebar() {
  const navItems = [
    { icon: House, href: '/dashboard/exporter', label: 'Home' },
    {
      icon: Magnifier,
      href: '/dashboard/exporter/products',
      label: 'Products',
    },
    {
      icon: Plus,
      href: '/dashboard/exporter/products/new',
      label: 'Add Product',
    },
    {
      icon: Briefcase,
      href: '/dashboard/exporter/company',
      label: 'Company Profile',
    },
    { icon: Envelope, href: '/dashboard/exporter/messages', label: 'Messages' },
    { icon: Person, href: '/dashboard/exporter/profile', label: 'Profile' },
    { icon: Gear, href: '/dashboard/exporter/settings', label: 'Settings' },
  ]

  const navContent = (
    <nav className='flex flex-col gap-1.5'>
      {navItems.map((item) => (
        <Link
          key={item.label}
          className='flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-100 hover:text-blue-800'
          href={item.href}
        >
          <item.icon className='h-5 w-5 ' />
          {item.label}
        </Link>
      ))}
    </nav>
  )

  return (
    <>
      <aside className='hidden w-64 shrink-0 border-r border-gray-200 bg-blue-800 hover:bg-blue-900 p-4 lg:block'>
        <div className='mb-6 px-3 text-xs font-semibold uppercase tracking-wider text-white '>
          Dashboard
        </div>
        {navContent}
      </aside>

      {/* Mobile Drawer Trigger & Drawer */}
      <div className='p-4 lg:hidden'>
        <Drawer>
          <Button variant='secondary' className='flex items-center gap-2'>
            <LayoutSideContentLeft className='h-5 w-5' />
            Menu
          </Button>
          <Drawer.Backdrop>
            <Drawer.Content placement='left'>
              <Drawer.Dialog>
                <Drawer.CloseTrigger />
                <Drawer.Header>
                  <Drawer.Heading>Navigation</Drawer.Heading>
                </Drawer.Header>
                <Drawer.Body>{navContent}</Drawer.Body>
              </Drawer.Dialog>
            </Drawer.Content>
          </Drawer.Backdrop>
        </Drawer>
      </div>
    </>
  )
}
