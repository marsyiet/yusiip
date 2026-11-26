"use client"

import React from 'react'
import { BlocksRenderer, type BlocksContent } from '@strapi/blocks-react-renderer'

const RichBlocks = ({ content }: { content: BlocksContent }) => {
  return (
    <div className='flex flex-col gap-5'>
      <BlocksRenderer
        content={content}
        blocks={{
          paragraph: ({ children }) => (
            <p className='text-lg font-serif text-neutral-800 text-justify leading-8'>{children}</p>
          ),
          heading: ({ children, level }) =>
            React.createElement(`h${level}`, { className: 'pt-4' }, children),
          link: ({ children, url }) => (
            <a href={url} className='text-brand hover:underline'>
              {children}
            </a>
          ),
          list: ({ children, format }) =>
            format === 'ordered' ? (
              <ol className='list-decimal space-y-2 pl-6 text-lg'>{children}</ol>
            ) : (
              <ul className='list-disc space-y-2 pl-6 text-lg'>{children}</ul>
            ),
          quote: ({ children }) => (
            <blockquote className='border-l-4 border-primary pl-6 italic'>
              {children}
            </blockquote>
          ),
        }}
      />
    </div>
  )
}

export default RichBlocks