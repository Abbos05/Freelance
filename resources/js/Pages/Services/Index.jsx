import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Link, Head, useForm } from '@inertiajs/react';
import ServiceItem from '@/Components/services/ServiceItem';
import '../../../css/service/service.css';

export default function ServiceIndex({ orders }) {

  return (
    <AuthenticatedLayout
    appName='GFDZS'>
      <Head title="Услуги" />

      <section className="project">
        <div className="container">
        <div>
            <h2>Заказы для выполнения</h2>
            <div className="prjct">
              <div className="project__blockall">
                {orders.length > 0 ? (
                  orders.map((order) => (
                    <ServiceItem key={order.id} item={order} isOrder={true} />
                  ))
                ) : (
                  <div className="project__block__item">
                    <div>
                      <p>У вас пока нет задач</p>
                      <Link href={route('services.search')}>Искать услугу</Link>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        
        </div>
      </section>
    </AuthenticatedLayout>
  );
}