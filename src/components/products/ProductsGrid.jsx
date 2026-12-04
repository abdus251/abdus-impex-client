'use client'

import React from 'react'
import Link from 'next/link'
import { Avatar, Button, Card } from '@heroui/react'

export default function ProductsGrid({ products = [], onViewDetails }) {
  if (!Array.isArray(products) || products.length === 0) {
    return (
      <div className='rounded-lg border border-dashed border-gray-300 py-12 text-center text-sm text-gray-500'>
        No products found.
      </div>
    )
  }

  return (
    <div className='mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3'>
      {products.map((product, index) => {
        const productId = String(product._id || product.id || index)
        const imageSrc =
          product.image ||
          'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'

        return (
          <Card
            key={productId}
            className='flex h-full flex-col justify-between gap-3 overflow-hidden rounded-xl border border-gray-200 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4'
          >
            <div className='space-y-3'>
              {/* Full-width responsive image across devices */}
              <div className='relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-gray-100'>
                <img
                  alt={product.title || 'Product image'}
                  className='block h-full w-full object-cover select-none transition-transform duration-500 ease-out hover:scale-105'
                  loading='lazy'
                  src={imageSrc}
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/docs/demo1.jpg'
                  }}
                />
                <span className='absolute top-2.5 left-2.5 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-medium text-blue-700 backdrop-blur-xs'>
                  {product.category || 'Uncategorized'}
                </span>
              </div>

              <Card.Header className='p-0'>
                <Card.Title className='line-clamp-1 text-base font-semibold text-gray-900 sm:text-lg'>
                  {product.title || 'Untitled Product'}
                </Card.Title>
                <Card.Description className='mt-1 text-sm font-medium text-gray-700'>
                  ${product.pricePerUnit ?? 0} / {product.unit || 'unit'}
                  {product.minOrderQuantity ? (
                    <span className='ml-2 text-xs font-normal text-gray-500'>
                      (MOQ: {product.minOrderQuantity} {product.unit || 'units'}
                      )
                    </span>
                  ) : null}
                </Card.Description>
              </Card.Header>
            </div>

            <div className='space-y-3 pt-1'>
              <Card.Footer className='flex items-center justify-between gap-2 border-t border-gray-100 p-0 pt-3'>
                <div className='flex min-w-0 items-center gap-2'>
                  <Avatar
                    aria-label='Exporter avatar'
                    className='size-5 shrink-0'
                  >
                    <Avatar.Image
                      alt='Exporter avatar'
                      src='https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/red.jpg'
                    />
                    <Avatar.Fallback className='text-xs'>EX</Avatar.Fallback>
                  </Avatar>
                  <span className='truncate text-xs text-gray-600'>
                    {product.sourcingLocation || 'Bangladesh'}
                  </span>
                </div>

                {product.status && (
                  <span className='shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-700'>
                    {product.status}
                  </span>
                )}
              </Card.Footer>

              {onViewDetails ? (
                <Button
                  className='w-full'
                  color='primary'
                  onPress={() => onViewDetails(product)}
                >
                  View Details
                </Button>
              ) : (
                <Link
                  href={`/products/${productId}`}
                  className='block w-full rounded-lg bg-blue-600 px-4 py-2 text-center text-sm font-medium text-white transition hover:bg-blue-700'
                >
                  View Details
                </Link>
              )}
            </div>
          </Card>
        )
      })}
    </div>
  )
}
