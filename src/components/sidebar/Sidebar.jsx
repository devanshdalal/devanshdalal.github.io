import React from 'react';

import Sorting from './filters/Filters';
import Info from './info/Info';

import './sidebar.css';

const Sidebar = (props) => (
  <aside className="sidebar" aria-label="Repository tools">
    <details className="repository-sort">
      <summary>Sort repositories</summary>
      <div className="sorting-options">
        <Sorting
          onSortChange={props.onSortChange}
          sortBy={props.sortBy}
          order={props.order}
        />
      </div>
    </details>
    <Info />
  </aside>
);

export default Sidebar;
