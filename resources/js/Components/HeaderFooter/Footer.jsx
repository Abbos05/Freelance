import React from 'react';

const Footer = () => {
    return (
        <div className="footer-clean">
            <footer>
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="footer__item__block">
                            <div className=""><a href="#"><i className="icon ion-social-facebook"></i></a><a href="#"><i className="icon ion-social-twitter"></i></a><a href="#"><i className="icon ion-social-snapchat"></i></a><a href="#"><i className="icon ion-social-instagram"></i></a>
                                <img src="/img/footer.png" alt="a" />
                            </div>
                            <div className="col-sm-4 col-md-3 item">
                                <h3>Услуги</h3>
                                <ul>
                                    <li><a href="/services/search?category=web&search=">Web</a></li>
                                    <li><a href="/services/search?category=design&search=">Design</a></li>
                                    <li><a href="/services/search?category=media&search=">Media</a></li>
                                </ul>
                            </div>
                            <div className="col-sm-4 col-md-3 item">
                                <h3>О нас</h3>
                                <ul>
                                    <li><a href="javascript://">О компании</a></li>
                                    <li><a href="/profile/index">Проекти</a></li>
                                    <li><a href="/services/search">Поиск услуг</a></li>
                                    {/* <li><a href="javascript://">Legacy</a></li> */}
                                </ul>
                            </div>
                            <div className="col-sm-4 col-md-3 item">
                                <h3>Общее</h3>
                                <ul>
                                    <li><a href="/services">Мой проект</a></li>
                                    <li><a href="/profile/index">Профиль</a></li>
                                    <li><a href="/chats">Чат</a></li>
                                </ul>
                            </div>
                            <div className="col-lg-3 item social">
                                <a href="#facebook"><ion-icon name="logo-facebook"></ion-icon></a>
                                <a href="#twitter"><ion-icon name="logo-twitter"></ion-icon></a>
                                <a href="#snapchat"><ion-icon name="logo-snapchat"></ion-icon></a>
                                <a href="#instagram"><ion-icon name="logo-instagram"></ion-icon></a>
                                <p className="copyright">Freelance © 2025</p>
                            </div>
                        </div>


                    </div>
                </div>
            </footer>
        </div>

    );
};

export default Footer;