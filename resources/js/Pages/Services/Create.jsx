import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm, Head,} from '@inertiajs/react';
import '../../../css/service/service.css';

export default function ServiceCreate({ auth }) {
  const { data, setData, post, processing, errors } = useForm({
    title: '',
    description: '',
    price: '',
    category: '',
    images: [], 
  });

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setData('images', files);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    formData.append('description', data.description);
    formData.append('price', data.price);
    formData.append('category', data.category);
    data.images.forEach((image, index) => {
      formData.append(`images[]`, image); 
    });

    post('/services', {
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      preserveState: true,
      onSuccess: () => {
        setData({ title: '', description: '', price: '', category: '', images: [] });
      },
    });
  };

  return (
    <AuthenticatedLayout>
      <Head title="Cоздание" />

      <section className="CreateBlock">
        <div className="container">
          <h2>Создание услуги</h2>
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

              <label htmlFor="images">Изображения</label>
              <input
                type="file"
                id="images"
                multiple
                accept="image/*"
                onChange={handleImageChange}
              />
              {errors.images && <p className="error">{errors.images}</p>}
              {data.images.length > 0 && (
                <p>{data.images.length} изображений выбрано</p>
              )}

              <div>
                <button type="submit" disabled={processing}>
                  Создать
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}