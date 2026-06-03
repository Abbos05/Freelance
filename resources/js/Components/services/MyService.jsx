import { Link, useForm } from '@inertiajs/react';
import '../../../css/service/service.css';

export default function MyService({ services, auth, authUser}) {
  const { delete: destroy } = useForm();

  const handleDelete = (id) => {
    if (confirm('Вы уверены, что хотите удалить эту услугу?')) {
      destroy(route('services.destroy', id), {
        onSuccess: () => console.log('Услуга удалена'),
        onError: (errors) => {
          console.error('Ошибка удаления:', errors);
          alert('Не удалось удалить услугу. Попробуйте снова.');
        },
      });
    }
  };


  const getFirstImage = (images) => {
    if (!images) return '/img/service/users/NoImg.png';
    
    try {
      const parsedImages = typeof images === 'string' ? JSON.parse(images) : images;
      
      if (Array.isArray(parsedImages) && parsedImages.length > 0) {
        return `${parsedImages[0]}`;
      }
      
      if (typeof parsedImages === 'string') {
        return `${parsedImages}`;
      }
      
      return '/img/service/users/NoImg.png';
    } catch (error) {
      console.error('Ошибка парсинга images:', error, images);
      return '/img/service/users/NoImg.png';
    }
  };

  return (
    <div className="prjct">
      <div className="project__blockall">
        {services.length > 0 ? (
          services.map((service) => (
            <div key={service.id} className="project__block__items">
              <div className="service__image__wrapper">
                <img
                  src={getFirstImage(service.images)}
                  alt={service.title}
                  className="service__image"
                />
              </div>
              <div className="service__content">
                <h3>{service.title}</h3>
                <p className="service__description">{service.description}</p>
                <p className="service__price">Цена: {service.price} руб.</p>
                {authUser.id && service.user_id === authUser.id && (
                  <div className="button__group">
                    <Link href={route('services.edit', service.id)} className="edit__button">
                      Редактировать
                    </Link>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        handleDelete(service.id);
                      }}
                      className="delete__button"
                    >
                      Удалить
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="project__block__item">
            <div>
              <p>У вас пока нет услуг</p>
              {authUser.id && (
                <Link className="createService" href={route('services.create')}>
                  Добавить услугу
                </Link>
              )}
            </div>
          </div>
        )}
        {services.length > 0 && authUser.id && (
          <Link href={route('services.create')} className="add-service-link createService">
            Добавить услугу
          </Link>
        )}
      </div>
    </div>
  );
}