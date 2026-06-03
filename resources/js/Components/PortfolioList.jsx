import { Link, router } from '@inertiajs/react';
import '../../css/profile/portfolio.css';

export default function PortfolioList({ portfolios, authUser }) {
  // Обработчик удаления портфолио
  const handleDelete = (portfolioId) => {
    if (confirm('Вы уверены, что хотите удалить этот проект?')) {
      router.delete(route('portfolio.destroy', portfolioId), {
        onSuccess: () => {
          console.log('Портфолио удалено');
        },
        onError: (errors) => {
          console.error('Ошибка удаления:', errors);
          alert('Не удалось удалить портфолио. Попробуйте снова.');
        },
      });
    }
  };

  return (
    <section className="portfolio">
      <div className="container">
        <h2>Портфолио</h2>
        <div className="portfolio__block">
          {portfolios.length > 0 ? (
            portfolios.map((portfolio) => (
              <div key={portfolio.id} className="portfolio__block__item">
                <div className="portfolio__image__wrapper">
                  <img
                    src={portfolio.image || '/img/service/users/NoImg.png'}
                    alt={portfolio.title}
                    className="portfolio__image"
                  />
                  <div className="portfolio__overlay">
                    <span className="portfolio__title">{portfolio.title}</span>
                    {portfolio.user_id === authUser.id && (
                      <button
                        className="portfolio__delete__button"
                        onClick={(e) => {
                          e.preventDefault();
                          handleDelete(portfolio.id);
                        }}
                      >
                        Удалить
                      </button>
                    )}
                     {portfolio.user_id === authUser.id && (
                <Link href={route('portfolio.create')} className="create-link">
                  Добавить еще проект
                </Link>
              )}
                  </div>
                  
                </div>
                
              </div>
              
            ))
          ) : (
            <div className="no-portfolio">
              <p>Портфолио пока пусто</p>
              {authUser && (
                <Link href={route('portfolio.create')} className="create-link">
                  Добавить проект
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}