import React from 'react';
import { Link } from '@inertiajs/react';

function SimpleServiceItem({ image, text, category }) {
  return (
    <Link
      href={route('services.search', { category })}
      className="search__block__item"
      onClick={() => console.log(`Переход на категорию: ${category}`)}
    >
      <img src={image} alt={text} />
      <p>{text}</p>
    </Link>
  );
}

export default SimpleServiceItem;