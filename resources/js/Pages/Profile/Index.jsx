import ResponsiveNavLink from '@/Components/ResponsiveNavLink';
import { Link, Head } from '@inertiajs/react';
import Header from '@/Components/HeaderFooter/Header';
import Footer from '@/Components/HeaderFooter/Footer';
import PortfolioList from '@/Components/PortfolioList';
import { useState } from 'react';
import { router, usePage } from '@inertiajs/react';
import '../../../css/profile/style.css';
import MyService from '@/Components/services/MyService';


export default function Profile({ services, portfolios }) {
    const [setIsLogin, isLogin] = useState(false);
    const user = usePage().props.auth.user;
    const { props } = usePage();
    const users = props.users || [];
    const authUser = props.auth.user;



    return (

        <div className="min-h-screen bg-gray-100">
            <Head title="Профиль" />


            <Header />
            <div className="headerProfile__img">
                <img width="100%" src="/img/profile/headerimg.png" alt="" />
            </div>
            <section className="profile__data__user">
                <div className="container">
                    <div className="prfile__block">
                        <div className="prfile__block__item">
                            <div className="about__block__item__block">
                                <div className="about__block__item__block__list">
                                    <img className="img__profile" src={user.img} alt="" />
                                    <p className="user__name__title">{user.name}</p>
                                    <p className="accoutn_ver">Аккаунт {user?.is_blocked === true ? <span className='text-red-600'>заблакирован</span> : 'активен'}</p>

                                    <address>{user.country}, {user.city}</address>
                                    <p className="date_ver">На сайте с {new Date(user.created_at).toLocaleDateString()}</p>
                                </div>
                                <div className="about__block__item__block__list">
                                    <h2 className="user__name">
                                        {user.name}
                                    </h2>
                                    <h3>
                                        {user.profession}
                                    </h3>
                                    <p className="user__info">{user.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="prfile__block__item">
                            <div className="btn__block">
                                <ResponsiveNavLink
                                    method="post"
                                    href={route('logout')}
                                    as="button"
                                >
                                    <a href="">Выйти с аккаунта</a>
                                </ResponsiveNavLink>
                                <ResponsiveNavLink
                                    href={route('profile.edit')}
                                    as="button"
                                >
                                    <a href="">Редактировать</a>
                                </ResponsiveNavLink>
                                {user.role == 'admin' ? <Link href={route('admins')} ><button>Упаравление пользователей</button></Link> : ''}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {user.role !== 'admin' ? (
                <div>
                    {/* Другие секции профиля */}
                    <PortfolioList portfolios={portfolios} authUser={authUser} />
                    {/* Другие секции */}
                </div>
            ) : ('')}

            {/*  */}
            <div className='container'>
                <h2 className='service_title'>Мои услуги</h2>
                <MyService services={services} authUser={authUser} />
            </div>
            <Footer />
        </div>
    );
}