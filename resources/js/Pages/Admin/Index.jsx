import { useForm, Head } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { router, usePage } from '@inertiajs/react';



export default function AdminIndex({ auth, filter }) {
  const { data, setData, get } = useForm({
    filter: filter || 'All',
  });

  const handleFilterChange = () => {
    get(route('admin.index'), {
      preserveState: true,
      preserveScroll: true,
    });
  };

  const user = usePage().props.auth.user;
  const { props } = usePage();
  const users = props.users || [];


  const deleteUser = (userId) => {
      if (confirm('Вы уверены, что хотите удалить этого пользователя?')) {
          router.delete(route('admin.users.destroy', userId), {
              preserveScroll: true,
              onSuccess: () => {
                  console.log('Пользователь удален');
              },
              onError: (errors) => {
                  console.error('Ошибка при удалении:', errors);
              }
          });
      }
  };
  const toggleBlockUser = (userId) => {
      if (confirm('Вы уверены, что хотите изменить статус блокировки этого пользователя?')) {
          router.put(route('admin.users.block', userId), {
              preserveScroll: true,
              onSuccess: () => {
                  console.log('Статус блокировки изменен');
                  // Можно добавить автоматическое обновление списка пользователей
                  router.reload({ only: ['users'] });
              },
              onError: (errors) => {
                  console.error('Ошибка при изменении статуса:', errors);
              }
          });
      }
  };

  return (
    <AuthenticatedLayout>
      <Head title="Управление пользователами" />
      <div className="user__block container" id="user__block">
        <div className="user__title__block">
          <h2 className="user__title" id="user__title">Управление пользователями</h2>
        </div>

        {users.length > 0 && (
          <div className="user__text">
            <p>Пользователи</p>
            <p style={{ paddingLeft: '95px' }}>Статус</p>
            <p style={{ paddingLeft: '25px' }}>Email</p>
            <p>Действия</p>
          </div>
        )}

        <div className="user__blocks">
          {users.length > 0 ? (
            users.map(user => (
              <div
                key={user.id}
                className={`user__block__item ${user.role !== 'user' ? 'user__block__item__admin' : ''}`}
                draggable="true"
                data-user-id={user.id}
              >
                <div className="user__block__item__data">
                  <img src="/admin/img/avatar.svg" alt="avatar" />
                  <p title={`ID: ${user.id}, Почта: ${user.email}`}>{user.name}</p>
                </div>
                <div className="user__block__item__data">
                  <p>
                    {user.is_blocked ? 'Не активен' : 'Активен'}
                  </p>
                </div>
                <div className="user__block__item__data">
                  <p title={user.email}>{user.email || 'Нет почти'}</p>
                </div>
                <div className='user__block__item__data'>
                  <button
                    onClick={() => toggleBlockUser(user.id)}
                    className={`block__button ${user.is_blocked ? 'unblock' : ''}`}
                  >
                    {user.is_blocked ? 'Разблокировать' : 'Заблокировать'}
                  </button>
                  <button
                    onClick={() => deleteUser(user.id)}
                    className="delete__button"
                  >
                    Удалить
                  </button>
                </div>

              </div>
            ))
          ) : (
            <h2 className="nouser">Нет таких пользователей</h2>
          )}
        </div>
      </div>
    </AuthenticatedLayout>
  );
}