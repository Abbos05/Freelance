import React from 'react';
import { useState } from 'react';


export default function HeaderSign({ setIsModalOpen, setIsLogin}) {

    return (
        <header>
            <div className="container">
                <div className="header">
                    <div className="header__item">
                        <img className="logo__block" src="/img/header.png" alt="Логотип" />
                        <div className="search__block">
                            <form action="">
                                <input type="text" name="search" id="search" placeholder="Поиск" />
                                <button type="button">Найти</button>
                            </form>
                        </div>
                    </div>
                    <div className="header__item">
                        <a
                            className="login__button"

                            onClick={(e) => {
                                e.preventDefault();
                                console.log("Клик сработал!");
                                setIsModalOpen(true);
                                setIsLogin(true);
                            }}
                        >
                            Войти
                        </a>

                        <a

                            className="login__button"
                            
                            onClick={(e) => {
                                e.preventDefault();
                                console.log("Клик сработал!");
                                setIsModalOpen(true);
                                setIsLogin(false);
                            }}
                        >
                            Регистрация
                        </a>
                    </div>
                </div>
            </div>
        </header >
    );
};
