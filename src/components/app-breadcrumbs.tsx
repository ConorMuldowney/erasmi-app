'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb';
import { HomeIcon } from 'lucide-react';

function formatSegment(segment: string) {
  return segment
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (l) => l.toUpperCase());
}

export function AppBreadcrumbs() {
  const pathname = usePathname();
  const segments = pathname.split('/').filter(Boolean); // remove empty segments

  const lastIndex = segments.length - 1;
  const breadcrumbs = segments.map((segment, i) => {
    const href = '/' + segments.slice(0, i + 1).join('/');

    return (
      <BreadcrumbItem key={href}>
        {i === lastIndex ? (
          <BreadcrumbPage>{formatSegment(segment)}</BreadcrumbPage>
        ) : (
          <BreadcrumbLink asChild>
            <Link href={href}>{formatSegment(segment)}</Link>
          </BreadcrumbLink>
        )}
      </BreadcrumbItem>
    );
  });

  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem className="hidden md:block">
          <Link href="/">Home</Link>
        </BreadcrumbItem>
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={i}>
            <BreadcrumbSeparator className="hidden md:block" />
            {crumb}
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
