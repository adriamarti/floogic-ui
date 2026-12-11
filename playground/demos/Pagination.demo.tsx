import React, { useState } from 'react';
import { Pagination } from '@floogic/ui';
import { DemoGroup } from '../components/DemoSection';
import type { DemoMeta } from '../types';

export const meta: DemoMeta = {
  id: 'pagination',
  title: 'Pagination',
  category: 'Navigation',
  description: 'Interactive multi-page navigation control.',
};

export default function PaginationDemo() {
  const [page, setPage] = useState(3);

  return (
    <DemoGroup label={`Active page: ${page} of 12`}>
      <Pagination currentPage={page} totalPages={12} onPageChange={setPage} />
    </DemoGroup>
  );
}
