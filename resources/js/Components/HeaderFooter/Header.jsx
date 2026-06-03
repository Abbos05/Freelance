import React, { useState } from 'react';
import { router, usePage } from '@inertiajs/react';

const Header = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { url } = usePage(); 
  const handleInputChange = (value) => {
    setSearchQuery(value);
    if (value.length > 1) {
      fetch(`/services/suggestions?query=${encodeURIComponent(value)}`)
        .then((response) => response.json())
        .then((data) => {
          setSuggestions(data);
          setShowSuggestions(true);
          console.log('Suggestions:', data);
        });
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Обработка поиска
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery) {
      const category = suggestions.find(
        (s) => s.type === 'category' && s.name.toLowerCase() === searchQuery.toLowerCase()
      );
      router.get(
        '/services/search',
        { category: category ? category.value : '', search: category ? '' : searchQuery },
        { preserveState: true, preserveScroll: true }
      );
      setSearchQuery('');
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  // Выбор подсказки
  const handleSuggestionClick = (suggestion) => {
    if (suggestion.type === 'category') {
      router.get(
        '/services/search',
        { category: suggestion.value, search: '' },
        { preserveState: true, preserveScroll: true }
      );
    } else {
      router.get(
        '/services/search',
        { search: suggestion.name, category: '' },
        { preserveState: true, preserveScroll: true }
      );
    }
    setSearchQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  };

  return (
    <header>
      <div className="container">
        <div className="header">
          <div className="header__item">
            <a href="/">
              <img className="logo__block" src="/img/header.png" alt="Логотип" />
            </a>
            <div className="search__block">
              <form onSubmit={handleSearch}>
                <div className="search__input__wrapper">
                  <input
                    type="text"
                    name="search"
                    id="search"
                    placeholder="Поиск услуг но имени"
                    value={searchQuery}
                    onChange={(e) => handleInputChange(e.target.value)}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  />
                  {showSuggestions && suggestions.length > 0 && (
                    <ul className="search__suggestions">
                      {suggestions.map((suggestion, index) => (
                        <li
                          key={`${suggestion.type}-${index}`}
                          onMouseDown={() => handleSuggestionClick(suggestion)}
                        >
                          {suggestion.type === 'category' ? (
                            <span className="suggestion__category">{suggestion.name}</span>
                          ) : (
                            <span>{suggestion.name}</span>
                          )}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
                <button type="submit">Найти</button>
              </form>
            </div>
          </div>
          <div className="header__item">
            <ul>
              <li>
                <a href="/services" className={url.startsWith('/services') ? 'active' : ''}>
                  Заказы
                </a>
              </li>
              <li>
                <a href="/chats" className={url.startsWith('/chats') ? 'active' : ''}>
                  Чаты
                </a>
              </li>
              <li>
                <a href="/profile/index" className={url.startsWith('/profile') ? 'active' : ''}>
                  Профиль
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;