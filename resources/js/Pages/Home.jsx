import { Head, useForm } from '@inertiajs/react';
import React, { useEffect } from 'react';
import { useState } from 'react';
import Header from '@/Components/HeaderFooter/Header';
import HeaderSign from '@/Components/HeaderFooter/HeaderSign';
import Footer from '@/Components/HeaderFooter/Footer';
import SimpleServiceList from '@/Components/services/SimpleServiceList';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import Checkbox from '@/Components/Checkbox';
import { Link, usePage } from '@inertiajs/react';
import '../../css/hello.css';

export default function Home({ auth, canResetPassword }) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  const { url } = usePage(); // Получаем текущий URL страницы

  const services = [
    { image: 'img/image.png', text: 'Разработка в IT', category: 'web' },
    { image: 'img/image2.png', text: 'Дизайн', category: 'design' },
    { image: 'img/image3.png', text: 'SEO и трафик', category: 'seo' },
    { image: 'img/image4.png', text: 'Соцсети и реклама', category: 'smm' },
    { image: 'img/image5.png', text: 'Тексти и переводи', category: 'text' },
    { image: 'img/image6.png', text: 'Аудио, видео, съемка', category: 'media' },
  ];
  const { data: loginData, setData: setLoginData, post: loginPost, processing: loginProcessing, errors: loginErrors, reset: loginReset } = useForm({
    email: '',
    password: '',
    remember: false,
  });

  const { data: registerData, setData: setRegisterData, post: registerPost, processing: registerProcessing, errors: registerErrors, reset: registerReset } = useForm({
    name: '',
    profession: '',
    description: '',
    country: '',
    city: '',
    email: '',
    password: '',
    password_confirmation: '',
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    loginPost(route('login'), {
      onSuccess: () => {
        setIsModalOpen(false);
        loginReset();
      },
      onFinish: () => loginReset('password'),
    });
  };

  useEffect(() => {
    if (url === '/login') {
      setIsModalOpen(true);
    }
    else if (url === '/register') {
      setIsModalOpen(true);
      setIsLogin(false);
    }
  }, [url]);

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    registerPost(route('register'), {
      onSuccess: () => {
        setIsModalOpen(false);
        registerReset();
      },
      
      onFinish: () => registerReset('password', 'password_confirmation'),
    });
    
  };

  return (
    <>
      {auth.user ? <Header /> : <HeaderSign setIsModalOpen={setIsModalOpen} setIsLogin={setIsLogin} />}
      <Head title="Home" />
      <section className="service">
        <div className="container">
          <h2>Услуга фрилансеров</h2>
          <SimpleServiceList services={services} />
        </div>
      </section>
      <section className="about">
        <div className="container">
          <div className="about__block">
            <div className="about__block__item">
              <h2>Фриланс</h2>
              <p>Фриланс платформа №1</p>
            </div>
            <div className="about__block__item">
              <h2>10</h2>
              <p>Активных заданий</p>
            </div>
            <div className="about__block__item">
              <h2>1</h2>
              <p>Новых заданий за неделю</p>
            </div>
            <div className="about__block__item">
              <h2>5</h2>
              <p>Новых проектов за неделю</p>
            </div>
          </div>
        </div>
      </section>

      <section className="review">
        <div className="container">
          <h2>Что говорят о фрилансе клиенты</h2>
          <div className="review__block">
            <div className="review__block__item">
              <img src="img/review/image.png" alt="review__img" />
              <p className="review__user__name">Иван</p>
              <p>За 10 тыс. руб. получила сотни уникальных изображений для промоматериалов</p>
            </div>
            <div className="review__block__item">
              <img src="img/review/image-1.png" alt="review__img" />
              <p className="review__user__name">Артем</p>
              <p>Сэкономила 7 тыс. руб. при переносе сайта на Laravel</p>
            </div>
            <div className="review__block__item">
              <img src="img/review/image-2.png" alt="review__img" />
              <p className="review__user__name">Александр</p>
              <p>Сэкономил 266 000 руб. на запуске проекта</p>
            </div>
            <div className="review__block__item">
              <img src="img/review/image-3.png" alt="review__img" />
              <p className="review__user__name">Иван</p>
              <p>Сэкономила 8 тыс. руб. на шапке для сайта</p>
            </div>
          </div>
        
        </div>
      </section>

      {isModalOpen && (
        <div className="modal__overlay">
          <div className="modal__content">
            <button
              className="modal__close"
              onClick={() => setIsModalOpen(false)}
            >
              ×
            </button>
            <div className="modal__tabs">
              <button
                className={`tab__button ${isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(true)}
              >
                Вход
              </button>
              <button
                className={`tab__button ${!isLogin ? 'active' : ''}`}
                onClick={() => setIsLogin(false)}
              >
                Регистрация
              </button>
            </div>

            {isLogin ? (
              <form onSubmit={handleLoginSubmit}>
                <div>
                  <InputLabel htmlFor="email" value="Email" />
                  <TextInput
                    id="email"
                    type="email"
                    name="email"
                    value={loginData.email}
                    className="mt-1 block w-full"
                    autoComplete="username"
                    isFocused={true}
                    onChange={(e) => setLoginData('email', e.target.value)}
                  />
                  <InputError message={loginErrors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                  <InputLabel htmlFor="password" value="Пароль" />
                  <TextInput
                    id="password"
                    type="password"
                    name="password"
                    value={loginData.password}
                    className="mt-1 block w-full"
                    autoComplete="current-password"
                    onChange={(e) => setLoginData('password', e.target.value)}
                  />
                  <InputError message={loginErrors.password} className="mt-2" />
                </div>

                <div className="mt-4 block">
                  <label className="flex items-center">
                    <Checkbox
                      name="remember"
                      checked={loginData.remember}
                      onChange={(e) => setLoginData('remember', e.target.checked)}
                    />
                    <span className="ms-2 text-sm text-gray-600">
                      Запомнить меня
                    </span>
                  </label>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  {canResetPassword && (
                    <Link
                      href={route('password.request')}
                      className="text-sm text-gray-600 underline hover:text-gray-900"
                    >
                      Забыли пароль?
                    </Link>
                  )}
                  <PrimaryButton disabled={loginProcessing}>
                    Войти
                  </PrimaryButton>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit}>
                <div>
                  <InputLabel htmlFor="name" value="Имя" />
                  <TextInput
                    id="name"
                    name="name"
                    value={registerData.name}
                    className="mt-1 block w-full"
                    autoComplete="name"
                    isFocused={true}
                    onChange={(e) => setRegisterData('name', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.name} className="mt-2" />
                </div>
                <br />
                <div>
                  <InputLabel htmlFor="profession" value="Ваша профессия" />
                  <TextInput
                    id="profession"
                    name="profession"
                    value={registerData.profession}
                    className="mt-1 block w-full"
                    autoComplete="profession"
                    isFocused={true}
                    onChange={(e) => setRegisterData('profession', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.profession} className="mt-2" />
                </div>
                <br />
                <div>
                  <InputLabel htmlFor="country" value="Страна*" />
                  <TextInput
                    id="country"
                    name="country"
                    value={registerData.country}
                    className="mt-1 block w-full"
                    autoComplete="country"
                    isFocused={true}
                    onChange={(e) => setRegisterData('country', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.country} className="mt-2" />
                </div>
                <br />
                <div>
                  <InputLabel htmlFor="city" value="Город*" />
                  <TextInput
                    id="city"
                    name="city"
                    value={registerData.city}
                    className="mt-1 block w-full"
                    autoComplete="city"
                    isFocused={true}
                    onChange={(e) => setRegisterData('city', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.city} className="mt-2" />
                </div>
                <div className="mt-4">
                  <InputLabel htmlFor="description" value="Описание" />
                  <textarea
                    id="description"
                    name="description"
                    value={registerData.description}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm"
                    rows="5"
                    onChange={(e) => setRegisterData('description', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.description} className="mt-2" />
                </div>
                <div className="mt-4">
                  <InputLabel htmlFor="email" value="Email" />
                  <TextInput
                    id="email"
                    type="email"
                    name="email"
                    value={registerData.email}
                    className="mt-1 block w-full"
                    autoComplete="username"
                    onChange={(e) => setRegisterData('email', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.email} className="mt-2" />
                </div>

                <div className="mt-4">
                  <InputLabel htmlFor="password" value="Пароль" />
                  <TextInput
                    id="password"
                    type="password"
                    name="password"
                    value={registerData.password}
                    className="mt-1 block w-full"
                    autoComplete="new-password"
                    onChange={(e) => setRegisterData('password', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.password} className="mt-2" />
                </div>

                <div className="mt-4">
                  <InputLabel htmlFor="password_confirmation" value="Подтверждение пароля" />
                  <TextInput
                    id="password_confirmation"
                    type="password"
                    name="password_confirmation"
                    value={registerData.password_confirmation}
                    className="mt-1 block w-full"
                    autoComplete="new-password"
                    onChange={(e) => setRegisterData('password_confirmation', e.target.value)}
                    required
                  />
                  <InputError message={registerErrors.password_confirmation} className="mt-2" />
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <Link
                    href={route('login')}
                    className="text-sm text-gray-600 underline hover:text-gray-900"
                    onClick={(e) => {
                      setIsLogin(true);
                    }}
                  >
                    Уже зарегистрированы?
                  </Link>
                  <PrimaryButton disabled={registerProcessing}>
                    Зарегистрироваться
                  </PrimaryButton>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </>
  );
}