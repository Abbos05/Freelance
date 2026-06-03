import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useForm, Head} from '@inertiajs/react';
import '../../../css/service/service.css';

export default function PortfolioCreate() {
  const { data, setData, post, processing, errors } = useForm({
    title: '',
    image: null, // Инициализируем как null для одного файла
  });

  // Обработка выбора файла
  const handleImageChange = (e) => {
    const file = e.target.files[0]; 
    setData('image', file || null); 
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('title', data.title);
    if (data.image) {
      formData.append('image', data.image); 
    }

    post('/portfolio', {
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
      preserveState: true,
      onSuccess: () => {
        setData({ title: '', image: null }); 
      },
    });
  };

  return (
    <AuthenticatedLayout>
      <Head title="Создание" />

      <section className="CreateBlock">
        <div className="container">
          <h2>Добавление портфолио</h2>
          <div className="project__block">
            <form onSubmit={handleSubmit}>
              <label htmlFor="title">Название вашего проекта</label>
              <input
                type="text"
                id="title"
                value={data.title}
                onChange={(e) => setData('title', e.target.value)}
                placeholder="Введите название проекта"
                required
              />
              {errors.title && <p className="error">{errors.title}</p>}

              <label htmlFor="image">Обложка</label>
              <input
                type="file"
                id="image"
                name="image"
                accept="image/*"
                onChange={handleImageChange}
              />
              {errors.image && <p className="error">{errors.image}</p>}

              <button type="submit" disabled={processing}>
                Создать
              </button>
            </form>
          </div>
        </div>
      </section>
    </AuthenticatedLayout>
  );
}