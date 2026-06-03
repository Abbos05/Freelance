import { useState } from 'react';
import { router, usePage, useForm, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import '../../../css/service/service.css';

export default function OrderShow({ }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const { delete: destroy } = useForm();
  const { auth, order } = usePage().props;

 const images = order.service.images ? JSON.parse(order.service.images) : ['/img/service/users/NoImg.png'];

 const handlePrevImage = () => {
   setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
 };

 const handleNextImage = () => {
   setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
 };

  const handleDelete = (id) => {
    if (confirm('Удалить заказ?')) {
      destroy(route('order.destroy', id), {
        onSuccess: () => console.log('Заказ удалён'),
      });
    }
  };

  const handleChat = () => {
    if (!auth || !order) {
      alert('Нет данных для начала чата');
      return;
    }

    let recipientId;
    if (auth.id === order.user_id) {
      recipientId = order.freelancer_id;
    } else if (auth.id === order.freelancer_id) {
      recipientId = order.user_id;
    } else {
      alert('У вас нет доступа к этому чату');
      return;
    }

    if (recipientId === auth.id) {
      alert('Нельзя начать чат с самим собой');
      return;
    }

    router.post(route('chats.store'), { 
      user_id: recipientId,
      order_id: order.id, // Передаём order_id
    }, {
      onSuccess: () => {
        console.log('Чат успешно создан');
      },
      onError: (errors) => {
        console.error('Ошибка при создании чата:', errors);
        alert(Object.values(errors).flat().join('\n'));
      },
    });
  };

  return (
    <AuthenticatedLayout>
      <Head title="Заказы" />
      <section className="container">
        <div className="viewService">
        <div className="viewService__item">
            <h2 className="viewService__header">{order.service.title}</h2>
            <div className="slider_Two__item">
              <div className="imgViewSerice">
                <img
                  src={images[currentImageIndex]}
                  id="fotoss"
                  alt={order.service.title}
                  className="section__img"
                />
              </div>
              {images.length > 1 && (
                <div className="slider_Two__item__1">
                  <div className="btm__slider">
                    <div className="slider__icon">
                      <img src="/img/service/users/left.png" alt="Previous" onClick={handlePrevImage} />
                    </div>
                    <div className="slider__icon1">
                      <img src="/img/service/users/right.png" alt="Next" onClick={handleNextImage} />
                    </div>
                  </div>
                </div>
              )}
            </div>
            <div className="countImgView">
              <p>{currentImageIndex + 1} из {images.length}</p>
            </div>
            {/* Превью всех изображений */}
            {images.length > 0 && (
              <div className="imagePreviews">
                {images.map((image, index) => (
                  <img
                    key={index}
                    src={image}
                    alt={`Превью ${index + 1}`}
                    className={index === currentImageIndex ? 'preview active' : 'preview'}
                    onClick={() => setCurrentImageIndex(index)}
                    style={{ width: '60px', height: '60px', objectFit: 'cover', margin: '5px', cursor: 'pointer' }}
                  />
                ))}
              </div>
            )}
          </div>
          <div className="viewService__item">
            <p className="priceService">
              <span>{order.price}₽</span> Детали заказа
            </p>
            <div className="service__user__block">
              <div className="service__user">
                <img src={order.user.img ?? '/img/service/users/avatar.svg'} alt={order.user.name} />
                <p className="service__user__name">{order.user.name}</p>
              </div>
              
              <p className="review">
                <img src="/img/service/users/review.png" alt="Rating" /> {order.service.rating}{' '}
                <span>({order.service.reviews_count || '5'})</span>
              </p>
            </div>
            <div className="textViewService">
              <p>Доработка до 100% результата</p>
              <p><span>{order.execution_days || 1}</span> дней на выполнение</p>
              <p>Выполнено заказов <span>{order.service.completed_orders || 1}</span></p>
              <p><span>{order.service.reviews_count || 1}</span> оценка в заказах</p>
              <p>Заказов в работе <span>{order.service.orders_in_progress || 1}</span></p>
            </div>
            <div className="viewServiceBtn">
              <button onClick={handleChat}>
                Написать
              </button>
              <button
                onClick={() => handleDelete(order.id)}
                className="delete__button"
              >
                Отменить заказ
              </button>
            </div>
          </div>
        </div>
        <div className="viewServiceOfOrder">
          <h2>Об этом заказе</h2>
          <p>{order.service.description}</p>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}