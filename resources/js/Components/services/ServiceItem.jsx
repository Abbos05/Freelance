import { Link, usePage } from '@inertiajs/react';
import '../../../css/service/service.css';

export default function ServiceItem({ item, isOrder = false, auth }) {
  const { props } = usePage();
  const data = isOrder ? item.service : item;
  const user =  item.user;
  const routeName = isOrder ? 'orders.show' : 'services.show';

  const id = isOrder ? item.id : item.id;
  const profileUser = props.profileUser;

  // Парсим изображения из JSON или используем заглушку
  const images = data.images
    ? Array.isArray(data.images)
      ? data.images
      : JSON.parse(data.images)
    : [];
  const mainImage = images.length > 0 ? `${images[0]}` : '/img/service/users/NoImg.png';

  return (
    <Link
      href={route(routeName, id)}
      className="service__list project__block__items"
      onClick={() =>
        console.log(`Переход на ${isOrder ? 'заказ' : 'услугу'}:`, {
          id: id,
          title: data.title,
        })
      }
    >
      <div className="service__item">
        <img src={mainImage} alt={data.title} />
        <h3>{data.title}</h3>
        <p>{isOrder ? item.price : data.price}₽</p>
        {isOrder && <p>Статус: {item.status ?? 'В ожидании'}</p>}
        <div className="service__project__userBlock">
          <Link
            href={route(user?.id === auth ? 'profile.index' : 'profile.show', user?.id ?? '')}
            className="service__user"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={user?.img ?? '/img/service/users/avatar.svg'}
              alt="avatar"
            />
            <p className="service__user__name">
              {auth !== undefined && user?.id === auth ? (
                 <span>Ваша услуга</span> 
              ) : (
                user?.name ?? profileUser?.name ?? 'Пользователь'
              )}
            </p>
          </Link>
          <p className="review">
            <img src="/img/service/users/review.png" alt="review" />{' '}
            {data.rating ?? '4.9'} <span>({data.reviews_count ?? 5})</span>
          </p>
        </div>
      </div>
    </Link>
  );
}