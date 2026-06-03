import { Link, usePage, Head } from '@inertiajs/react';
import Header from '@/Components/HeaderFooter/Header';
import ServiceItem from '@/Components/services/ServiceItem';
import { useState } from 'react';
import { router } from '@inertiajs/react';
import Footer from '@/Components/HeaderFooter/Footer';
import PortfolioList from '@/Components/PortfolioList';
import '../../../css/profile/style.css';
import '../../../css/service/service.css';

export default function Profile({ services, portfolios, user}) {
  const { props } = usePage();
  const authUser = props.auth.user; // Текущий авторизованный пользователь
  const profileUser = props.profileUser; // Пользователь, чей профиль просматриваем
  // const services = props.services || []; // Услуги пользователя
  const [showingNavigationDropdown, setShowingNavigationDropdown] = useState(false);

  const deleteUser = (userId) => {
    if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
      router.delete(route('admin.users.destroy', userId), {
        preserveScroll: true,
        onSuccess: () => {
          console.log('Пользователь удален');
        },
        onError: (errors) => {
          console.error('Ошибка при удалении:', errors);
        },
      });
    }
  };

  const handleChat = () => {

    if (profileUser.id === authUser) {
      alert('Нельзя начать чат с самим собой');
      return;
    }

    router.post(route('chats.store'), { user_id: profileUser.id }, {
      onError: (errors) => alert(Object.values(errors).flat().join('\n')),
    });
  };

  return (
    
    <div className="min-h-screen bg-gray-100">
      <Header />
      <Head title="Профиль" />

      <br />
      <br />
      <section className="profile__data__user">
        <div className="container">
          <div className="prfile__block">
            <div className="prfile__block__item">
              <div className="about__block__item__block">
                <div className="about__block__item__block__list">
                  <img className="img__profile" src={profileUser.img || '/img/default-avatar.png'} alt="" />
                  <p className="user__name__title">{profileUser.name}</p>
                  <p className="accoutn_ver">Аккаунт {profileUser?.is_blocked === true ? <span className='text-red-600'>заблакирован</span> : 'активен'}</p>
                  <address>{profileUser.country}, {profileUser.city}</address>
                  <p className="date_ver">
                    На сайте с {new Date(profileUser.created_at).toLocaleDateString()}
                  </p>
                </div>
                <div className="about__block__item__block__list">
                  <h2 className="user__name">{profileUser.name}</h2>
                  <h3>{profileUser.profession}</h3>
                  <p className="user__info">{profileUser.description}</p>
                </div>
              </div>
            </div>
            <div className="prfile__block__item">
              <div className="btn__block">
                <button onClick={handleChat}>
                  Написать
                </button>
                {authUser.role === 'admin' && authUser.id !== profileUser.id ? (
                  <Link
                    href={route('profile.block', profileUser.id)}
                    method="post"
                    as="button"
                  >
                    {profileUser.is_blocked ? 'Разблокировать' : 'Заблокировать'}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {profileUser.role !== 'admin' ? (
        <>

          <div>
            <PortfolioList portfolios={portfolios} authUser={authUser} />
          </div>
          <section className="services">
            <div className="container">

              <h2>Услуги</h2>
              <div className='portfolio__block'>
                {services.length > 0 ? (
                  services.map((data) => (
                    <ServiceItem key={data.id} services={services.data} item={data} isOrder={false} />
                  ))
                ) : (
                  <div className="project__block__item">
                    <div>
                      <p>У {profileUser.name} пока нет услуги</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        </>
      ) : null}

      <Footer />
    </div>
  );
}