import { useState} from 'react';
import { useForm, Head} from '@inertiajs/react';
import Header from '@/Components/HeaderFooter/Header';
import HeaderSign from '@/Components/HeaderFooter/HeaderSign';
import Footer from '@/Components/HeaderFooter/Footer';
import '../../../css/service/service.css';

export default function ServiceShow({ auth, service, order }) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  // Парсим JSON-строку изображений или используем заглушку, если пусто
  const images = service.images ? JSON.parse(service.images) : ['/img/service/users/NoImg.png'];

  // Переключение на предыдущее изображение
  const handlePrevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  // Переключение на следующее изображение
  const handleNextImage = () => {
    setCurrentImageIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  const { post, processing } = useForm();

  const handleOrder = (e) => {
    e.preventDefault();

    if (order?.service_id === service.id) {
      console.log('Заказ уже существует');
      return;
    }

    post(route('services.order', service.id), {
      onSuccess: () => console.log('Заказ создан'),
    });
  };

  const existingOrder = order && order.service_id === service.id;
  const chatLink = existingOrder && order.conversation_id
    ? route('chats.show', { conversation: order.conversation_id })
    : '#';

  const handleContact = (e) => {
    if (!existingOrder || !order.conversation_id) {
      e.preventDefault();
      alert('Сначала создайте заказ, чтобы связаться с продавцом');
    }
  };

  return (
    <>
      {auth.user ? <HeaderSign /> : <Header />}

      <Head title="Услуга" />
      <section className="container">
        <div className="viewService">
          <div className="viewService__item">
            <h2 className="viewService__header">{service.title}</h2>
            <div className="slider_Two__item">
              <div className="imgViewSerice">
                <img
                  src={images[currentImageIndex]}
                  id="fotoss"
                  alt={service.title}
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
              <span>{service.price}₽</span> Детали заказа
            </p>
            <div className="service__user__block">
              <div className="service__user">
                <img src={service.user.img ?? '/img/service/users/avatar.svg'} alt={service.user.name} />
                <p className="service__user__name">{service.user.name}</p>
              </div>
              <p className="review">
                <img src="/img/service/users/review.png" alt="Rating" /> {service.rating}{' '}
                <span>({service.reviews_count})</span>
              </p>
            </div>
            <div className="textViewService">
              <p>Доработка до 100% результата</p>
              <p><span>{service.execution_days}</span> дней на выполнение</p>
              <p>Выполнено заказов <span>{service.completed_orders}</span></p>
              <p><span>{service.reviews_count}</span> оценка в заказах</p>
              <p>Заказов в работе <span>{service.orders_in_progress}</span></p>
            </div>
            <div className="viewServiceBtn">
              <button onClick={handleOrder} disabled={processing || existingOrder}>
                Заказать за <span>{service.price}₽</span>
              </button>
            </div>
          </div>
        </div>
        <div className="viewServiceOfOrder">
          <h2>Об этом заказе</h2>
          <p>{service.description}</p>
        </div>
      </section>
      <Footer />
    </>
  );
}