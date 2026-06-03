import { Link, useForm, usePage, Head } from '@inertiajs/react';
import { useEffect, useState } from 'react';
import HeaderSign from '@/Components/HeaderFooter/HeaderSign';
import Header from '@/Components/HeaderFooter/Header';
import Footer from '@/Components/HeaderFooter/Footer';
import ServiceList from '@/Components/services/ServiceList';
import '../../../css/service/service.css';

const categoryTitles = {
  web: 'Создание сайтов',
  design: 'Дизайн',
  seo: 'SEO и трафик',
  smm: 'Соцсети и реклама',
  text: 'Тексты и переводы',
  media: 'Аудио, видео, съемка',
  '': 'Все услуги',
};

export default function ServiceSearch({ auth, services, filters = { category: '', search: '' } }) {
  const { props } = usePage();
  const [isLoading, setIsLoading] = useState(false);

  const { data, setData, get } = useForm({
    category: filters.category || '',
    search: filters.search || '',
  });

  // Синхронизация с filters
  useEffect(() => {
    if (data.category !== filters.category || data.search !== filters.search) {
      setData({
        category: filters.category || '',
        search: filters.search || '',
      });
    }
  }, [filters.category, filters.search]);

  // Отправка запроса при изменении фильтров
  useEffect(() => {
    setIsLoading(true);
    console.log('Отправка фильтров:', data);
    get(route('services.search'), {
      data: { category: data.category, search: data.search },
      preserveState: true,
      preserveScroll: true,
      only: ['services', 'filters'],
      onSuccess: () => {
        console.log('Фильтрация успешна:', data);
        setIsLoading(false);
      },
      onError: (errors) => {
        console.log('Ошибка фильтрации:', errors);
        setIsLoading(false);
      },
    });
  }, [data.category, data.search]);

  // Обработка изменения категории
  const handleCategoryChange = (value) => {
    setData({
      category: value,
      search: '', // Сбрасываем search при смене категории
    });
  };

  return (
    <>
      {auth?.user ? <HeaderSign /> : <Header />}
      <Head title="Поиск" />

      <section className="project">
        <div className="container">
          <h2>
            {data.search
              ? `Поиск: ${data.search}`
              : categoryTitles[data.category] || 'Все услуги'}
          </h2>
          <div className="service__filtr__block">
            <div className="service__filtr">
              <p>Фильтр:</p>
              <select
                value={data.category}
                onChange={(e) => handleCategoryChange(e.target.value)}
              >
                <option value="" select >Все категории</option>
                <option value="web">Создание сайта</option>
                <option value="design">Дизайн</option>
                <option value="seo">SEO и трафик</option>
                <option value="smm">Соцсети и реклама</option>
                <option value="text">Тексты и переводы</option>
                <option value="media">Аудио, видео, съемка</option>
              </select>
            </div>
          </div>
          {isLoading ? (
            <p className="loading">Загрузка...</p>
          ) : services.data.length > 0 ? (
            <ServiceList services={services.data} auth={auth?.id} profileUser={props.profileUser} />
          ) : (
            <p className="no-services">
              Услуги не найдены{' '}
              {(data.category || data.search) && (
                <button
                  className="reset-filter"
                  onClick={() => setData({ category: '', search: '' })}
                >
                  Сбросить фильтр
                </button>
              )}
            </p>
          )}
        </div>
      </section>
      <Footer />
    </>
  );
}