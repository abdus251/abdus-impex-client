import {
  Briefcase,
  FolderPlus,
  House,
  LayoutSideContentLeft,
  Magnifier,
  Plus,
} from '@gravity-ui/icons'

import { Button, Drawer } from '@heroui/react'
import { Package } from 'lucide-react'
import Link from 'next/link'

const navigationByRole = {
  exporter: [
    {
      icon: House,
      href: '/dashboard/exporter',
      label: 'Home',
    },
    {
      icon: Package,
      href: '/dashboard/exporter/products',
      label: 'All Products',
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
    {
      icon: FolderPlus,
      href: '/dashboard/exporter/add-photo',
      label: 'Add Photo / Video',
    },
  ],

  importer: [
    {
      icon: House,
      href: '/dashboard/importer',
      label: 'Home',
    },
    {
      icon: Magnifier,
      href: '/products',
      label: 'Browse Products',
    },
  ],

  admin: [
    {
      icon: House,
      href: '/dashboard/admin',
      label: 'Admin Overview',
    },
  ],
}

export function DashboardSidebar({ role }) {
  const navItems = navigationByRole[role] || []

  const navContent = (
    <nav className='flex flex-col gap-1.5'>
      {navItems.map((item) => {
        const Icon = item.icon

        return (
          <Link
            key={item.href}
            href={item.href}
            className='flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-gray-200 transition-colors hover:bg-gray-100 hover:text-blue-800'
          >
            <Icon className='h-5 w-5' />
            {item.label}
          </Link>
        )
      })}
    </nav>
  )

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className='hidden w-64 shrink-0 border-r border-gray-200 bg-blue-800 p-4 hover:bg-blue-900 lg:block'>
        <div className='mb-6 px-3 text-xs font-semibold uppercase tracking-wider text-white'>
          {role} Dashboard
        </div>

        {navContent}
      </aside>

      {/* Mobile Drawer */}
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
                  <Drawer.Heading>{role} Navigation</Drawer.Heading>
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
