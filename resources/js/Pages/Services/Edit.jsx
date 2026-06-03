import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm } from '@inertiajs/react';
import '../../../css/service/service.css';
import '../../../css/profile/style.css';
export default function ServiceEdit({ auth, Head, service }) {
  const { data, setData, put, processing, errors } = useForm({
    title: service.title,
    description: service.description || '',
    price: service.price,
    category: service.category || '', // ✅ заменить rubrika → category
    images: null,
  });


  const handleSubmit = (e) => {
    e.preventDefault();
    put(`/services/${service.id}`);
  };

  return (
    <AuthenticatedLayout>
      <Head title="Изменение" />

      <section className="project">
        <div className="container">
          <h2>Редактирование услуги</h2>
          <div className="project__block">
            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Название услуги</label>
              <input
                type="text"
                id="title"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                placeholder="Введите название услуги"
                required
              />
              {errors.title && <p className="error">{errors.title}</p>}
              <p><span>{data.title.length}</span> из 60 символов</p>

              <label htmlFor="description">Описание</label>
              <textarea
                id="description"
                value={data.description}
                onChange={(e) => setData('description', e.target.value)}
                placeholder="Опишите, что вы предлагаете..."
                rows="5"
                cols="72"
              />
              {errors.description && <p className="error">{errors.description}</p>}

              <label htmlFor="category">Рубрика</label>
              <select
                id="category"
                value={data.category}
                onChange={(e) => setData('category', e.target.value)}
                required
              >
                <option value="" disabled>
                  Выберите рубрику
                </option>
                <option value="web">Создание сайта</option>
                <option value="design">Дизайн</option>
                <option value="seo">SEO и трафик</option>
                <option value="smm">Соцсети и реклама</option>
                <option value="text">Тексты и переводы</option>
                <option value="media">Аудио, видео, съемка</option>
                <option value="other">Другое</option>
              </select>
              {errors.category && <p className="error">{errors.category}</p>}
              
              <label htmlFor="price">Цена (до 1 млн ₽)</label>
              <input
                type="number"
                id="price"
                value={data.price}
                onChange={(e) => setData('price', e.target.value)}
                placeholder="₽ Введите цену"
                required
              />
              {errors.price && <p className="error">{errors.price}</p>}

              <label htmlFor="images">Обложка</label>
              {service.images && (
                <div>
                  <p>Текущая обложка:</p>
                  <img
                    src={`/storage/${service.images}`}
                    alt="Current"
                    style={{ maxWidth: '200px' }}
                  />
                </div>
              )}
              <input
                type="file"
                id="images"
                onChange={(e) => setData('images', e.target.files[0])}
              />
              {errors.images && <p className="error">{errors.images}</p>}

              <div>
                <button type="submit" disabled={processing} className="submit__button">
                  Сохранить
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}
