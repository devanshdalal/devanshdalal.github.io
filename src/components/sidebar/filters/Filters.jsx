import React, { Fragment } from 'react';
import './filters.css';

const SORT_CATEGORIES = [
  { value: 'language', label: 'Language' },
  { value: 'stargazers_count', label: 'Stars' },
  { value: 'created_at', label: 'Date' }
];
const ORDER_CATEGORIES = [
  { value: 'asc', label: 'Ascending' },
  { value: 'desc', label: 'Descending' }
];

const Sorting = ({ onSortChange, sortBy, order }) => (
  <Fragment>
    <fieldset className="sort">
      <legend>Sort by</legend>
      <div className="sort-group">
        {SORT_CATEGORIES.map(({ value, label }) => (
          <button
            key={value}
            className="sort-item"
            type="button"
            aria-pressed={sortBy === value}
            onClick={() => onSortChange(value, order)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
    <fieldset className="order">
      <legend>Order</legend>
      <div className="sort-group">
        {ORDER_CATEGORIES.map(({ value, label }) => (
          <button
            key={value}
            className="sort-item"
            type="button"
            aria-pressed={order === value}
            onClick={() => onSortChange(sortBy, value)}
          >
            {label}
          </button>
        ))}
      </div>
    </fieldset>
  </Fragment>
);

export default Sorting;
